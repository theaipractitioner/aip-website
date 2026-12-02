/* Headline rates quoted on the audience pages (managers, Cambodia, NGOs).
   These repeat figures that live in pages/services.astro and
   components/NgoRate.astro, which remain the published source: change
   them there first, then here. Bundles are described without "worth"
   figures (SEO plan, section 3). */
export const RATES = {
  oneToOne: "$175",
  smallGroup: "$1,750",
  halfDay: "$2,500",
  fullDay: "$4,000",
  adoption90: "$6,500",
  readinessReview: "$1,800",
};

/** Pages for a particular buyer. Listed in the footer and on /services. */
export const audiencePages = [
  { label: "AI training for managers", href: "/ai-training-for-managers/" },
  { label: "AI training in Cambodia", href: "/ai-training-cambodia/" },
  { label: "AI training for NGOs", href: "/ai-training-for-ngos/" },
];
