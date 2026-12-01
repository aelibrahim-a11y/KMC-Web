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
  /**
   * Official social profiles. Add each URL here once the account is live;
   * they are published as `sameAs` in the structured data.
   */
  sameAs: [] as string[],
} as const;

export const absoluteUrl = (path: string) =>
  `${SITE.url}${path === "/" ? "/" : path}`;
