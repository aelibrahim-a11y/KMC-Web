/**
 * Per-page search metadata. This list also drives prerendering and sitemap.xml,
 * so a page that is not listed here is not built as a static HTML file.
 *
 * Titles: aim for 50-60 characters. Descriptions: 140-160 characters.
 */
export type SchemaPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export interface RouteSeo {
  path: string;
  /** Short label used in breadcrumbs. */
  label: string;
  title: string;
  description: string;
  schemaType: SchemaPageType;
  noindex?: boolean;
}

export const ROUTES: RouteSeo[] = [
  {
    path: "/",
    label: "Home",
    title: "Waterproofing Company in Lebanon Since 1971 | KMC",
    description:
      "KMC is an architect-led waterproofing consultancy and contractor in Beirut, protecting Lebanon's hospitals, banks and public buildings since 1971.",
    schemaType: "WebPage",
  },
  {
    path: "/about",
    label: "About",
    title: "About Eng. Kassem Mansour | KMC Waterproofing Lebanon",
    description:
      "Meet Eng. Kassem Mansour, the architect behind Kassem Mansour Co.: five decades of waterproofing design, specification and site supervision in Lebanon.",
    schemaType: "AboutPage",
  },
  {
    path: "/work",
    label: "Work",
    title: "Waterproofing Projects in Lebanon | KMC Project Ledger",
    description:
      "Browse 80+ documented KMC waterproofing projects across Lebanon: roofs, basements and terraces for hospitals, banks, schools and government buildings.",
    schemaType: "CollectionPage",
  },
  {
    path: "/services",
    label: "Services",
    title: "Waterproofing Services: Roofs, Basements, Leaks | KMC",
    description:
      "Waterproofing consultancy, application and supervision in Lebanon: bituminous, PVC and TPO membranes, crystalline systems, injection and leak diagnosis.",
    schemaType: "WebPage",
  },
  {
    path: "/sectors",
    label: "Sectors",
    title: "Waterproofing for Hospitals, Banks & Public Buildings | KMC",
    description:
      "KMC waterproofs healthcare, education, banking, government, commercial, hospitality, industrial and residential buildings across Lebanon.",
    schemaType: "WebPage",
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact KMC | Waterproofing Consultation in Beirut",
    description:
      "Request a waterproofing consultation, leak investigation or specification review. Call +961 76 717 161 or send your project details to KMC in Beirut.",
    schemaType: "ContactPage",
  },
];

/** Used for any URL that is not in ROUTES. Never indexed, never in the sitemap. */
export const NOT_FOUND: RouteSeo = {
  path: "/404",
  label: "Page not found",
  title: "Page Not Found | KMC",
  description:
    "The page you are looking for does not exist. Return to Kassem Mansour Co. for waterproofing consultancy and application in Lebanon.",
  schemaType: "WebPage",
  noindex: true,
};

export const normalizePath = (pathname: string) => {
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

export const findRoute = (pathname: string): RouteSeo =>
  ROUTES.find((r) => r.path === normalizePath(pathname)) ?? NOT_FOUND;
