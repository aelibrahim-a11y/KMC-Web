/**
 * schema.org structured data (JSON-LD). Only facts that are visibly published
 * on the site are stated here: no ratings, opening hours or street address.
 */
import { SITE, absoluteUrl } from "./site";
import { ROUTES, langOf, publicPath, type RouteSeo } from "./routes";

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const FOUNDER_ID = `${SITE.url}/about#founder`;

const organization = () => ({
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: SITE.name,
  alternateName: [SITE.shortName, "KMC Lebanon"],
  description:
    "Architect-led waterproofing consultancy and application for institutional, healthcare, banking, commercial and residential buildings in Lebanon.",
  // Separates KMC from similarly named firms (a materials supplier, a medical centre)
  // without naming them, using only what /services already says.
  disambiguatingDescription:
    "Kassem Mansour Co. (KMC) is an independent waterproofing consultancy and contractor in Beirut, Lebanon, led by Eng. Kassem Mansour. It is not a manufacturer's agent and chooses waterproofing systems for each building on their technical merit.",
  slogan: "Five Decades. Still dry.",
  url: absoluteUrl("/"),
  logo: absoluteUrl(SITE.logo),
  image: absoluteUrl(SITE.ogImage),
  telephone: SITE.phone,
  email: SITE.email,
  foundingDate: SITE.foundingYear,
  founder: { "@id": FOUNDER_ID },
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.locality,
    addressCountry: SITE.countryCode,
  },
  areaServed: { "@type": "Country", name: SITE.countryName },
  knowsAbout: [
    "Waterproofing",
    "Roof waterproofing",
    "Basement waterproofing",
    "Bituminous membranes",
    "PVC and TPO membranes",
    "Crystalline waterproofing",
    "Injection and crack repair",
    "Leak detection",
    "Flood testing",
    "Dampness treatment",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    telephone: SITE.phone,
    email: SITE.email,
    areaServed: SITE.countryCode,
    availableLanguage: ["Arabic", "French", "English"],
  },
  ...(SITE.sameAs.length ? { sameAs: [...SITE.sameAs] } : {}),
});

const founder = () => ({
  "@type": "Person",
  "@id": FOUNDER_ID,
  name: SITE.founderName,
  honorificPrefix: "Eng.",
  jobTitle: "Founder & Senior Architect",
  worksFor: { "@id": ORG_ID },
  image: absoluteUrl("/founder.webp"),
  alumniOf: { "@type": "CollegeOrUniversity", name: "Beirut Arab University" },
  memberOf: { "@type": "Organization", name: "Order of Engineers and Architects, Beirut" },
  knowsLanguage: ["Arabic", "French", "English"],
});

const website = () => ({
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absoluteUrl("/"),
  name: SITE.name,
  alternateName: SITE.shortName,
  inLanguage: [SITE.language, "ar"],
  publisher: { "@id": ORG_ID },
});

const breadcrumb = (route: RouteSeo) => {
  const home = langOf(route) === "ar" ? { name: "الرئيسية", item: absoluteUrl("/ar/") } : { name: "Home", item: absoluteUrl("/") };
  const trail = [home];
  if (route.parent) trail.push({ name: route.parent.label, item: absoluteUrl(route.parent.path) });
  trail.push({ name: route.label, item: absoluteUrl(publicPath(route)) });
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(publicPath(route))}#breadcrumb`,
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, ...t })),
  };
};

/** The three service groups published on /services. */
const SERVICE_GROUPS = [
  {
    name: "Waterproofing Consultancy & Specification",
    description:
      "Soil and groundwater analysis, system selection and performance design, technical specification authoring, BOQ and drawing review, and budgetary feasibility studies.",
  },
  {
    name: "Waterproofing Application & Supervision",
    description:
      "Certified on-site execution, technical supervision, substrate preparation verification, quality control protocols, and daily site logging and reporting.",
  },
  {
    name: "Leak Diagnosis, Testing & Lifecycle Audits",
    description:
      "Forensic failure diagnosis, structural integrity testing, infrared leak detection, preventative stewardship audits, and heritage remediation design.",
  },
];

const services = () =>
  SERVICE_GROUPS.map((s, i) => ({
    "@type": "Service",
    "@id": `${absoluteUrl("/services")}#service-${i + 1}`,
    name: s.name,
    description: s.description,
    serviceType: "Waterproofing",
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: SITE.countryName },
    url: absoluteUrl("/services"),
  }));

export function buildJsonLd(route: RouteSeo): Record<string, unknown> | null {
  if (route.noindex) return null;
  const isKnown = ROUTES.includes(route);
  if (!isKnown) return null;

  const pageUrl = absoluteUrl(publicPath(route));
  const isHome = route.path === "/" || route.path === "/ar";

  const page: Record<string, unknown> = {
    "@type": route.schemaType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: route.title,
    description: route.description,
    inLanguage: langOf(route),
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl(SITE.ogImage) },
    ...(isHome ? {} : { breadcrumb: { "@id": `${pageUrl}#breadcrumb` } }),
    ...(route.path === "/about" ? { mainEntity: { "@id": FOUNDER_ID } } : {}),
  };

  const graph: Record<string, unknown>[] = [organization(), founder(), website(), page];
  if (!isHome) graph.push(breadcrumb(route));
  if (route.path === "/services") graph.push(...services());

  return { "@context": "https://schema.org", "@graph": graph };
}
