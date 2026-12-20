/* ------------------------------------------------------------------ */
/*  Entity constants — single source of truth                          */
/*                                                                     */
/*  These values must stay identical across the website, LinkedIn,     */
/*  Facebook and Substack. AI engines assemble one understanding of    */
/*  the business from every source they can find; inconsistent         */
/*  descriptions weaken it. Change here, then mirror on every          */
/*  platform — never edit a page in isolation.                         */
/* ------------------------------------------------------------------ */

export const SITE_URL = "https://theaipractitioner.ai";

export const TRADING_NAME = "The AI Practitioner";
export const COMPANY_NAME = "Groundframe Ltd";
export const LEGAL_NAME = `${COMPANY_NAME} trading as ${TRADING_NAME}`;
export const FOUNDER = "Tim Parkin";

/* A UK limited company must state its registered name, company number and
   place of registration on its website, in readable text — structured data
   does not satisfy it. Rendered in the footer on every page.

   The leading zero is part of the number and is never to be dropped:
   09715227, not 9715227. Companies House numbers are eight-character
   identifiers rather than integers, so the zero is significant and the
   number must never be stored as one or reformatted by anything that
   treats it as one. Note that the policy .docx on iCloud Drive all give it
   as "Company No. 9715227" without the zero — the site does not take the
   number from them, but they are wrong and want correcting at their next
   revision.

   Two guards keep the zero on, because it went missing once already and
   nothing complained. The assertion below fails the build the moment this
   constant stops being eight digits. It cannot see a number typed straight
   into a page, though, so scripts/check-company-number.mjs runs after the
   build and scans the rendered HTML for the same mistake anywhere. Both are
   deliberately fatal: a failed build leaves the previous site up, which is
   the safe direction to fail in.

   The registered office is the company's statutory address in the UK. It is
   deliberately separate from LOCATION below, which is where Tim actually
   works and what the site says about being based in Cambodia — the two are
   different facts and must not be merged. */
export const COMPANY_NUMBER = "09715227";

if (!/^[0-9]{8}$/.test(COMPANY_NUMBER)) {
  throw new Error(
    `COMPANY_NUMBER must be exactly eight digits, got "${COMPANY_NUMBER}". ` +
      "The registered number is 09715227: the leading zero is part of it, " +
      "and dropping it makes the statutory disclosure in the footer wrong " +
      "on every page. Keep it a quoted string — anything that treats the " +
      "value as a number will strip the zero again.",
  );
}
export const COMPANY_JURISDICTION = "England and Wales";
export const REGISTERED_OFFICE = {
  street: "49 Station Road",
  town: "Polegate",
  county: "East Sussex",
  postcode: "BN26 6EA",
  country: "United Kingdom",
};
export const REGISTERED_OFFICE_LINE = [
  REGISTERED_OFFICE.street,
  REGISTERED_OFFICE.town,
  REGISTERED_OFFICE.county,
  REGISTERED_OFFICE.postcode,
].join(", ");

/** Used verbatim, everywhere. Supersedes the older "AI Fluency for Professionals". */
export const ANCHOR_PHRASE = "AI Fluency for Experienced Professionals";

/** Mission Statement v1.0, agreed 7 June 2026 (next review 7 June 2027).
 *  Source: Cowork OS / Business Development / 04 Brand & Content /
 *  AIP-Mission-Statement-v1.0.docx. Used verbatim: change it there, not here. */
export const MISSION_STATEMENT =
  "The AI Practitioner exists to close the gap between AI\u2019s potential and an organisation\u2019s ability to realise it \u2014 through practical training and consultancy that turns capable professionals into a genuine competitive advantage.";

/* ------------------------------------------------------------------ */
/*  Social profiles                                                    */
/*                                                                     */
/*  A list rather than a constant per platform: more are expected over */
/*  the coming months, and adding one should mean adding a line here   */
/*  and nothing else. The footer renders this in order, and the        */
/*  Organization's `sameAs` is built from it — that is the field that  */
/*  tells a search engine these pages are the same business, so a      */
/*  profile added to the footer and not to `sameAs` is only half       */
/*  linked.                                                            */
/*                                                                     */
/*  `web.facebook.com`, which is what the browser address bar shows,   */
/*  is Facebook's desktop-forcing host. `www` is the canonical one and */
/*  serves the same page on every device.                              */
/* ------------------------------------------------------------------ */
export const SOCIAL_PROFILES = [
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/tim-parkin-ai-practitioner",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61590907649270",
  },
] as const;

/* Tim's own profile, kept separate because the Person schema on /about
   and the "reach me directly" block on /contact point at the person
   rather than at the business's list of pages. It is the same URL as the
   LinkedIn entry above and reads from it so the two cannot drift. */
export const LINKEDIN_URL = SOCIAL_PROFILES[0].url;
export const CONTACT_EMAIL = "info@theaipractitioner.ai";

/* Cloudflare Turnstile site key for the contact form. Public by design; the
   matching secret is TURNSTILE_SECRET_KEY in Cloudflare Pages. Empty means no
   widget. Set this and deploy BEFORE adding the secret, or the form will
   reject everyone. See DEPLOYMENT.md §1. */
export const TURNSTILE_SITE_KEY: string = "0x4AAAAAAG4f8lJ6rMKKatJU";

export const LOCATION = {
  city: "Siem Reap",
  country: "Cambodia",
  countryCode: "KH",
};

/* ------------------------------------------------------------------ */
/*  Booking                                                            */
/*                                                                     */
/*  Live Cal.com event types (migrated from cal.eu on 2026-10-07; the  */
/*  old cal.eu links redirect here). Wiring CTAs straight to these     */
/*  gives a working conversion path without the /book page.            */
/*  NOTE: the marketing plan names Acuity Scheduling for Phase 2 —     */
/*  the live booking system is Cal.com. If that is reconciled in       */
/*  favour of Acuity, every CTA changes here and nowhere else.         */
/* ------------------------------------------------------------------ */

const CAL = "https://cal.com/etltmpn";

export const booking = {
  discoveryCall: `${CAL}/discovery-call`,
  oneToOne: `${CAL}/one-to-one-coaching`,
  followUp: `${CAL}/follow-up-one-to-one-session-s`,
  smallGroup: `${CAL}/small-group-workshop`,
  halfDay: `${CAL}/half-day-workshop`,
  halfDayAfternoon: `${CAL}/half-day-workshop-afternoon`,
  fullDay: `${CAL}/full-day-workshop`,
};

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/*                                                                     */
/*  Header and Footer both read from here so the two cannot drift.     */
/*  `softLaunch: false` hid a link at the 14 August soft launch — an    */
/*  empty blog and a non-functional booking page cost more credibility  */
/*  than they earn. Blog went live on 2026-08-29 with the week 34       */
/*  posts, and /book on 2026-09-01 for the full launch. Every link is   */
/*  now visible, so nothing is currently false.                         */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "About", href: "/about/", softLaunch: true },
  { label: "Services", href: "/services/", softLaunch: true },
  { label: "FAQ", href: "/faq/", softLaunch: true },
  { label: "Book", href: "/book/", softLaunch: true },
  { label: "Blog", href: "/blog/", softLaunch: true },
  { label: "Contact", href: "/contact/", softLaunch: true },
];

/** The links to render now. */
export const visibleNavLinks = navLinks.filter((link) => link.softLaunch);
