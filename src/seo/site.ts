/**
 * Single source of truth for business facts used in meta tags and structured data.
 * Every value here must match what is visibly published on the site.
 */
export const SITE = {
  /** Canonical origin. kmc-lb.com redirects here (see public/.htaccess). */
  url: "https://www.kmc-lb.com",
  name: "Kassem Mansour Co.",
  shortName: "KMC",
  tagline: "Waterproofing consultancy and application in Lebanon since 1971",
  phone: "+96176717161",
  phoneDisplay: "+961 76 717 161",
  email: "contact@kmc-lb.com",
  locality: "Beirut",
  countryCode: "LB",
  countryName: "Lebanon",
  foundingYear: "1971",
  founderName: "Kassem Mansour",
  language: "en",
  ogLocale: "en_US",
  logo: "/logo_full.webp",
  ogImage: "/og-image.jpg",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  /** Google Analytics 4 measurement ID. Empty turns analytics off (see src/lib/analytics.ts). */
  gaMeasurementId: "G-JBYXBY91NC",
  /** Official social profiles, published as `sameAs` in the structured data. */
  sameAs: [
    "https://www.instagram.com/kmc.lb/",
    "https://www.facebook.com/kmc.lb1971",
    "https://www.linkedin.com/company/kmc-lb/",
    "https://www.tiktok.com/@kmc.lb",
  ] as string[],
} as const;

/** The same profiles with display names, for the footer. */
export const SOCIAL_PROFILES = [
  { name: "Instagram", url: SITE.sameAs[0] },
  { name: "Facebook", url: SITE.sameAs[1] },
  { name: "LinkedIn", url: SITE.sameAs[2] },
  { name: "TikTok", url: SITE.sameAs[3] },
];

export const absoluteUrl = (path: string) =>
  `${SITE.url}${path === "/" ? "/" : path}`;
