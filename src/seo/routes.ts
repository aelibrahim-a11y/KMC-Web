/**
 * Per-page search metadata. This list also drives prerendering and sitemap.xml,
 * so a page that is not listed here is not built as a static HTML file.
 *
 * Titles: aim for 50-60 characters. Descriptions: 140-160 characters.
 */
/** Rows in public/kmc_projects.csv, counted at build time (see vite.config.ts). */
declare const __KMC_PROJECT_COUNT__: number;

export type SchemaPageType = "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";

export type PageLang = "en" | "ar";

export interface RouteSeo {
  path: string;
  /** Short label used in breadcrumbs. */
  label: string;
  title: string;
  description: string;
  schemaType: SchemaPageType;
  noindex?: boolean;
  /** Page language; English when omitted. Arabic pages are also right-to-left. */
  lang?: PageLang;
  /** The same page in the other language, for hreflang links and the language switch. */
  alternate?: string;
  /** Middle breadcrumb level, e.g. Services for a single service page. */
  parent?: { label: string; path: string };
  /** Public URL when it differs from `path` (the Arabic home lives at /ar/). */
  canonicalPath?: string;
  /** Built file, relative to dist/, when it differs from `<path>.html`. */
  file?: string;
}

export const ROUTES: RouteSeo[] = [
  {
    path: "/",
    label: "Home",
    title: "Waterproofing Company in Lebanon Since 1971 | KMC",
    description:
      "KMC is an architect-led waterproofing consultancy and contractor in Beirut, protecting Lebanon's hospitals, banks and public buildings since 1971.",
    schemaType: "WebPage",
    alternate: "/ar",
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
    description: `Browse ${__KMC_PROJECT_COUNT__} documented KMC waterproofing projects across Lebanon: roofs, basements and terraces for hospitals, banks, schools and government buildings.`,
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
    alternate: "/ar/contact",
  },

  // ── Service pages: one search intent each ──
  {
    path: "/roof-waterproofing",
    label: "Roof waterproofing",
    title: "Roof Waterproofing in Lebanon: Flat Roofs & Terraces | KMC",
    description:
      "Roof and terrace waterproofing in Lebanon: inspection, a system chosen for your roof, supervised application and a flood test before handover.",
    schemaType: "WebPage",
    parent: { label: "Services", path: "/services" },
    alternate: "/ar/roof-waterproofing",
  },
  {
    path: "/basement-waterproofing",
    label: "Basement waterproofing",
    title: "Basement & Underground Waterproofing in Lebanon | KMC",
    description:
      "Basement, parking and retaining-wall waterproofing in Lebanon, designed to BS 8102: external membranes, bentonite, crystalline systems and injection.",
    schemaType: "WebPage",
    parent: { label: "Services", path: "/services" },
  },
  {
    path: "/leak-detection",
    label: "Leak detection",
    title: "Leak Detection & Damp Diagnosis in Lebanon | KMC",
    description:
      "Find where the water comes from before you repair: KMC traces roof, facade, plumbing and ground leaks with thermal imaging and flood tests in Lebanon.",
    schemaType: "WebPage",
    parent: { label: "Services", path: "/services" },
    alternate: "/ar/leak-detection",
  },

  // ── Case studies from the project ledger ──
  {
    path: "/projects/aubmc",
    label: "AUBMC",
    title: "AUBMC Roof Waterproofing, Beirut | KMC Case Study",
    description:
      "KMC's roof waterproofing at AUBMC, the American University of Beirut Medical Center on Bliss Street, and why hospital roofs need a different approach.",
    schemaType: "WebPage",
    parent: { label: "Work", path: "/work" },
  },
  {
    path: "/projects/palais-de-justice",
    label: "Palais de Justice",
    title: "Palais de Justice Roofs: Beirut, Tripoli, Zahleh | KMC",
    description:
      "Roof waterproofing at the Palais de Justice courthouses in Beirut, Tripoli and Zahleh for the Ministry of Public Works: 6,800 m² recorded in 1998.",
    schemaType: "WebPage",
    parent: { label: "Work", path: "/work" },
  },
  {
    path: "/projects/starco",
    label: "Starco",
    title: "Starco Building Roof & Joints Waterproofing | KMC",
    description:
      "Roofs and joints of the Starco building in Beirut in 1984, then of New Starco in 1988: 20,000 m² of roof waterproofing recorded in KMC's project ledger.",
    schemaType: "WebPage",
    parent: { label: "Work", path: "/work" },
  },
  {
    path: "/projects/regie-liban",
    label: "Régie Liban",
    title: "Régie Liban Roof Waterproofing, Batroun 1972 | KMC",
    description:
      "KMC's earliest and largest recorded project: 24,000 m² of roof waterproofing for Régie Liban in Batroun in 1972, then its Tripoli, Ghazieh and Hadath sites.",
    schemaType: "WebPage",
    parent: { label: "Work", path: "/work" },
  },

  // ── Arabic pages: written in Arabic for Arabic searches, not translated ──
  {
    path: "/ar",
    canonicalPath: "/ar/",
    file: "ar/index.html",
    lang: "ar",
    label: "الرئيسية",
    title: "شركة عزل مائي في لبنان منذ 1971 | KMC قاسم منصور",
    description:
      "شركة قاسم منصور (KMC) للعزل المائي في لبنان منذ 1971: كشف وعزل الأسطح، ومعالجة النشّ، وكشف تسرّب المياه بإشراف مهندس معماري. نحدّد السبب قبل العلاج.",
    schemaType: "WebPage",
    alternate: "/",
  },
  {
    path: "/ar/roof-waterproofing",
    lang: "ar",
    label: "عزل الأسطح",
    title: "عزل الأسطح والتراسات في لبنان | KMC قاسم منصور",
    description:
      "عزل الأسطح والتراسات في لبنان: كشف، واختيار النظام المناسب لسطحك، وتنفيذ بإشراف هندسي، واختبار غمر قبل التسليم. أغشية بيتومينية، وعزل سائل، وPVC وTPO.",
    schemaType: "WebPage",
    alternate: "/roof-waterproofing",
  },
  {
    path: "/ar/damp-treatment",
    lang: "ar",
    label: "معالجة النشّ",
    title: "معالجة النشّ والرطوبة في لبنان | KMC قاسم منصور",
    description:
      "هل يعود النشّ كلّ شتاء؟ نحدّد مصدره، سواء أكان السطح أم الواجهة أم الأنابيب أم الرطوبة الأرضية أم التكاثف، ونعالج السبب لا البقعة، بإشراف هندسي.",
    schemaType: "WebPage",
  },
  {
    path: "/ar/leak-detection",
    lang: "ar",
    label: "كشف تسرّب المياه",
    title: "كشف تسرّب المياه في لبنان | KMC قاسم منصور",
    description:
      "كشف تسرّب المياه في لبنان قبل أيّ تكسير: تصوير حراري واختبارات غمر لتحديد المصدر، سواء أكان السطح أم الواجهة أم الأنابيب أم الأرض، مع توصية واضحة بالإصلاح.",
    schemaType: "WebPage",
    alternate: "/leak-detection",
  },
  {
    path: "/ar/contact",
    lang: "ar",
    label: "تواصل معنا",
    title: "تواصل مع KMC | اطلب كشفاً على العزل أو النشّ في لبنان",
    description:
      "أخبرنا بما تلاحظه في سطحك أو جدرانك، وسنتواصل معك. راسلنا عبر واتساب، أو اتّصل بنا، أو أرسل بريداً إلكترونياً. مكتبنا في بيروت، ونعمل في جميع المناطق اللبنانية.",
    schemaType: "ContactPage",
    alternate: "/contact",
  },

  // Kept out of search results and the sitemap: they are for visitors, not searchers.
  {
    path: "/legal",
    label: "Legal notice",
    title: "Legal Notice | Kassem Mansour Co.",
    description:
      "Who runs the Kassem Mansour Co. website, how to read the information and project references on it, trademarks and copyright.",
    schemaType: "WebPage",
    noindex: true,
  },
  {
    path: "/privacy",
    label: "Privacy notice",
    title: "Privacy Notice | Kassem Mansour Co.",
    description:
      "How the Kassem Mansour Co. website uses Google Analytics, what it never keeps (anything you type), and how enquiries by email and WhatsApp are handled.",
    schemaType: "WebPage",
    noindex: true,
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

/** The public URL path of a route (the Arabic home is /ar/, not /ar). */
export const publicPath = (route: RouteSeo) => route.canonicalPath ?? route.path;

export const langOf = (route: RouteSeo): PageLang => route.lang ?? "en";

export const normalizePath = (pathname: string) => {
  const clean = pathname.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean === "" ? "/" : clean;
};

export const findRoute = (pathname: string): RouteSeo =>
  ROUTES.find((r) => r.path === normalizePath(pathname)) ?? NOT_FOUND;
