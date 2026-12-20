/* ------------------------------------------------------------------ */
/*  POST /api/contact — Cloudflare Pages Function                      */
/*                                                                     */
/*  Writes a website enquiry into The AI Practitioner CRM in Notion.   */
/*  Cloudflare already hosts the site so this adds no new supplier,    */
/*  and Notion is already the system of record (Marketing Plan §6.4,   */
/*  §8.5).                                                             */
/*                                                                     */
/*  Two records are written, matching how the CRM is designed:         */
/*                                                                     */
/*    1. DB01 — Contacts      the person, as Status "Prospect"         */
/*    2. DB05 — Interactions  the enquiry itself, related to (1)       */
/*                                                                     */
/*  Step 2 is best-effort. If it fails the contact is still saved and  */
/*  the visitor still gets a success response — losing the touchpoint  */
/*  log is recoverable, losing the lead is not.                        */
/*                                                                     */
/*  After the CRM write, a notification email is sent to the enquiries */
/*  inbox through Resend, so a new enquiry shows up where Tim already  */
/*  looks. It is best-effort: if it is not configured or fails, the    */
/*  enquiry is still saved and the visitor still sees success. The     */
/*  failure is logged. Reply-To is the visitor, so Reply just works.   */
/*                                                                     */
/*  OPTIONAL environment variables (without the key, no email is sent) */
/*                                                                     */
/*    RESEND_API_KEY   Resend API key (starts re_), as a Secret        */
/*    NOTIFY_TO        Recipient, default info@theaipractitioner.ai    */
/*    NOTIFY_FROM      Sender on the verified domain, default          */
/*                     "AIP website <enquiries@theaipractitioner.ai>"  */
/*                                                                     */
/*    TURNSTILE_SECRET_KEY  Turnstile secret, as a Secret. Once set,  */
/*                     every enquiry needs a valid token. Without it  */
/*                     there is no Turnstile check. Set the site key  */
/*                     in src/config/site.ts first.                   */
/*                                                                     */
/*  REQUIRED environment variable, set in the Cloudflare Pages         */
/*  dashboard under Settings → Environment variables. Never commit it. */
/*                                                                     */
/*    NOTION_TOKEN   Internal integration secret (starts ntn_)         */
/*                                                                     */
/*  The integration must be shared with both databases via             */
/*  "Connections" on each database page, or Notion returns 404.        */
/*                                                                     */
/*  Database ids are not secret, so they live here rather than in the  */
/*  environment. They are the ids from the CRM "Databases" page and    */
/*  are overridable by env var if a database is ever rebuilt.          */
/* ------------------------------------------------------------------ */

interface Env {
  NOTION_TOKEN: string;
  RESEND_API_KEY?: string;
  NOTIFY_TO?: string;
  NOTIFY_FROM?: string;
  TURNSTILE_SECRET_KEY?: string;
  NOTION_CONTACTS_DB_ID?: string;
  NOTION_INTERACTIONS_DB_ID?: string;
}

const DEFAULT_CONTACTS_DB = "a9163899b44c4494a4ff7cd5124365e7"; // DB01
const DEFAULT_INTERACTIONS_DB = "d490326704144616b08f02500728ab91"; // DB05

const NOTION_VERSION = "2022-06-28";

/* Select values below MUST already exist as options in the CRM. Notion
   would silently create a new option for an unrecognised name, which is
   a structural change to a locked database — see the warning on the
   CRM's Databases page. Only existing options are used. */
const CONTACT_STATUS = "Prospect"; // DB01 Status
const CONTACT_SOURCE = "Inbound"; // DB01 Source
const INTERACTION_TYPE = "Website Enquiry"; // DB05 Type
const INTERACTION_OUTCOME = "Pending"; // DB05 Outcome

const json = (body: unknown, status: number) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

/** Notion rejects a single rich_text item over 2000 characters. */
const clamp = (s: string, max = 1900) =>
  s.length > max ? `${s.slice(0, max)}…[truncated]` : s;

const richText = (s: string) =>
  s ? { rich_text: [{ text: { content: clamp(s) } }] } : { rich_text: [] };

const notion = (env: Env, body: unknown) =>
  fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      authorization: `Bearer ${env.NOTION_TOKEN}`,
      "notion-version": NOTION_VERSION,
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });

/* Spam checks (December 2026). The honeypot alone was being walked
   past. No third party, cookie or storage is involved. A rejected sender
   is told to email instead, so a real person caught by mistake is not
   lost. Returns the reason, for the log, or null. */
const MIN_FILL_MS = 3000;
const spamReason = (
  elapsed: unknown,
  name: string,
  email: string,
  organisation: string,
  message: string
) => {
  // Set by the page script. Bots that post straight to this URL omit it.
  const ms = Number(elapsed);
  if (!Number.isFinite(ms) || ms < MIN_FILL_MS) return "too_fast_or_no_script";
  const all = `${name}\n${organisation}\n${message}`;
  if (/\b(t\.me|wa\.me|telegram\.me|bit\.ly|tinyurl\.com)\//i.test(all)) {
    return "messaging_or_short_link";
  }
  if ((all.match(/https?:\/\/|www\./gi) ?? []).length > 2) return "many_links";
  if (/https?:\/\/|www\./i.test(name)) return "link_in_name";
  if (/^no[._-]?reply/i.test(email)) return "noreply_address";
  // One word run together, "RobertGeoke", with a very short message.
  if (/^[A-Z][a-z]+[A-Z][a-z]+$/.test(name) && message.length < 80) {
    return "joined_name_short_message";
  }
  return null;
};

/** Asks Cloudflare whether the widget's token is genuine and unused. Fails
    closed: the page then tells the sender to email instead. */
const turnstilePassed = async (secret: string, token: string, ip: string | null) => {
  if (!token || token.length > 2048) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token, ...(ip && { remoteip: ip }) }),
    });
    const outcome = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (outcome.success !== true) {
      console.log("contact: turnstile refused", outcome["error-codes"]);
    }
    return outcome.success === true;
  } catch (err) {
    console.error("contact: turnstile check threw", err);
    return false;
  }
};

/** Plain-text notification. Never throws: the enquiry is already saved. */
const notify = async (
  env: Env,
  f: { name: string; email: string; organisation: string; message: string },
  crmOk: boolean
) => {
  if (!env.RESEND_API_KEY) {
    console.error("contact: RESEND_API_KEY not set, no notification sent");
    return;
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: env.NOTIFY_FROM ?? "AIP website <enquiries@theaipractitioner.ai>",
        to: [env.NOTIFY_TO ?? "info@theaipractitioner.ai"],
        reply_to: f.email,
        subject: `Website enquiry from ${f.name.slice(0, 100)}`,
        text: [
          `Name: ${f.name}`,
          `Email: ${f.email}`,
          `Organisation: ${f.organisation || "(not given)"}`,
          "",
          f.message,
          "",
          crmOk
            ? "Saved to the CRM (DB01 Contacts and DB05 Interactions)."
            : "NOT saved to the CRM. Add it by hand.",
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("contact: notification failed", res.status, await res.text());
    }
  } catch (err) {
    console.error("contact: notification threw", err);
  }
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // A plain HTML form post (JavaScript off) is answered with a redirect back
  // to the contact page, whose #sent and #error messages show on their own.
  // The page script sends JSON and gets JSON, exactly as before.
  const isForm = (request.headers.get("content-type") ?? "").includes("form");
  const reply = (payload: { ok: boolean; error?: string }, status: number) =>
    isForm
      ? new Response(null, {
          status: 303,
          headers: { Location: payload.ok ? "/contact/#sent" : "/contact/#error" },
        })
      : json(payload, status);

  if (!env.NOTION_TOKEN) {
    // Our misconfiguration, not the visitor's. Say so, so the page can
    // show the email address instead of pretending the enquiry landed.
    console.error("contact: NOTION_TOKEN not set");
    return reply({ ok: false, error: "unconfigured" }, 503);
  }

  let data: Record<string, unknown>;
  try {
    data = isForm
      ? Object.fromEntries(await request.formData())
      : await request.json();
  } catch {
    return reply({ ok: false, error: "invalid_json" }, 400);
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const message = String(data.message ?? "").trim();
  const organisation = String(data.organisation ?? "").trim();
  // Honeypot: a real person never fills a field they cannot see. Return
  // success so the bot moves on, but write nothing.
  if (String(data.website ?? "").trim()) return reply({ ok: true }, 200);

  if (!name || !email || !message) {
    return reply({ ok: false, error: "missing_fields" }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return reply({ ok: false, error: "invalid_email" }, 400);
  }

  const spam = spamReason(data.elapsed, name, email, organisation, message);
  if (spam) {
    console.log("contact: rejected as spam", spam);
    return reply({ ok: false, error: "rejected" }, 400);
  }

  // Last of the checks, so a token is only spent on an otherwise good enquiry.
  if (
    env.TURNSTILE_SECRET_KEY &&
    !(await turnstilePassed(
      env.TURNSTILE_SECRET_KEY,
      String(data["cf-turnstile-response"] ?? ""),
      request.headers.get("CF-Connecting-IP")
    ))
  ) {
    return reply({ ok: false, error: "rejected" }, 400);
  }

  /* DB01 Organisation is a RELATION to DB02, so a typed-in company name
     cannot be written to it directly — that would need a lookup-or-create
     against DB02 and risks duplicate organisation records from spelling
     variants. The name is recorded in Notes instead, for Tim to link by
     hand when he qualifies the lead.

     Accepted as the launch behaviour (6 Aug 2026). Revisit only if real
     enquiry volume makes the manual linking a burden. */
  const notes = [
    organisation ? `Organisation (as given): ${organisation}` : null,
    "",
    message,
  ]
    .filter((l) => l !== null)
    .join("\n");

  const contactRes = await notion(env, {
    parent: {
      database_id: env.NOTION_CONTACTS_DB_ID ?? DEFAULT_CONTACTS_DB,
    },
    properties: {
      Name: { title: [{ text: { content: clamp(name, 200) } }] },
      Email: { email },
      Notes: richText(notes),
      Status: { select: { name: CONTACT_STATUS } },
      Source: { select: { name: CONTACT_SOURCE } },
    },
  });

  if (!contactRes.ok) {
    // Log for debugging, never leak Notion's response to the page.
    console.error(
      "contact: notion rejected contact",
      contactRes.status,
      await contactRes.text()
    );
    // The lead must not be lost: email it anyway, then report the failure.
    await notify(env, { name, email, organisation, message }, false);
    return reply({ ok: false, error: "upstream" }, 502);
  }

  const contact = (await contactRes.json()) as { id?: string };

  /* Best-effort touchpoint log. A failure here must not fail the
     request — the lead is already captured. */
  if (contact.id) {
    try {
      const summary = organisation
        ? `Website contact form — ${organisation}`
        : "Website contact form";

      const interactionRes = await notion(env, {
        parent: {
          database_id:
            env.NOTION_INTERACTIONS_DB_ID ?? DEFAULT_INTERACTIONS_DB,
        },
        properties: {
          Title: {
            title: [
              { text: { content: clamp(`Website enquiry — ${name}`, 200) } },
            ],
          },
          Summary: richText(`${summary}\n\n${message}`),
          Date: { date: { start: new Date().toISOString() } },
          Type: { select: { name: INTERACTION_TYPE } },
          Outcome: { select: { name: INTERACTION_OUTCOME } },
          "Follow Up Required": { checkbox: true },
          Contact: { relation: [{ id: contact.id }] },
        },
      });

      if (!interactionRes.ok) {
        console.error(
          "contact: interaction log failed",
          interactionRes.status,
          await interactionRes.text()
        );
      }
    } catch (err) {
      console.error("contact: interaction log threw", err);
    }
  }

  await notify(env, { name, email, organisation, message }, true);
  return reply({ ok: true }, 200);
};
