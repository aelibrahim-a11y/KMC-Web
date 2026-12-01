/**
 * Head tags for a page. The same data is used twice:
 *  - at build time, renderHeadTags() writes the tags into each prerendered HTML file
 *  - in the browser, applySeo() keeps them in sync during client-side navigation
 */
import { SITE, absoluteUrl } from "./site";
import { findRoute, type RouteSeo } from "./routes";
import { buildJsonLd } from "./schema";

export interface PageSeo {
  route: RouteSeo;
  title: string;
  description: string;
  /** Empty for pages that must not be indexed. */
  canonical: string;
  robots: string;
  ogImage: string;
  jsonLd: Record<string, unknown> | null;
}

const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";
const NOINDEX_ROBOTS = "noindex, follow";
const JSONLD_ID = "seo-jsonld";

export function getSeo(pathname: string): PageSeo {
  const route = findRoute(pathname);
  return {
    route,
    title: route.title,
    description: route.description,
    canonical: route.noindex ? "" : absoluteUrl(route.path),
    robots: route.noindex ? NOINDEX_ROBOTS : INDEX_ROBOTS,
    ogImage: absoluteUrl(SITE.ogImage),
    jsonLd: buildJsonLd(route),
  };
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** JSON that is safe to place inside a <script> element. */
const serializeJsonLd = (data: Record<string, unknown>) =>
  JSON.stringify(data).replace(/</g, "\\u003c");

const OG_IMAGE_ALT = `${SITE.name} — ${SITE.tagline}`;

/** One <meta> or <link> tag: how to find it and which attribute holds its value. */
type TagSpec = {
  tag: "meta" | "link";
  key: [string, string];
  valueAttr: "content" | "href";
  value: string;
};

function tagSpecs(seo: PageSeo): TagSpec[] {
  const meta = (name: string, value: string): TagSpec => ({
    tag: "meta", key: ["name", name], valueAttr: "content", value,
  });
  const prop = (property: string, value: string): TagSpec => ({
    tag: "meta", key: ["property", property], valueAttr: "content", value,
  });

  const specs: TagSpec[] = [
    meta("description", seo.description),
    meta("robots", seo.robots),
  ];
  if (seo.canonical) {
    specs.push({ tag: "link", key: ["rel", "canonical"], valueAttr: "href", value: seo.canonical });
  }
  specs.push(
    prop("og:site_name", SITE.name),
    prop("og:type", "website"),
    prop("og:locale", SITE.ogLocale),
    prop("og:title", seo.title),
    prop("og:description", seo.description),
  );
  if (seo.canonical) specs.push(prop("og:url", seo.canonical));
  specs.push(
    prop("og:image", seo.ogImage),
    prop("og:image:width", String(SITE.ogImageWidth)),
    prop("og:image:height", String(SITE.ogImageHeight)),
    prop("og:image:alt", OG_IMAGE_ALT),
    meta("twitter:card", "summary_large_image"),
    meta("twitter:title", seo.title),
    meta("twitter:description", seo.description),
    meta("twitter:image", seo.ogImage),
  );
  return specs;
}

/** Build-time: the full block of head tags as an HTML string. */
export function renderHeadTags(seo: PageSeo, indent = "    "): string {
  const lines = [`<title>${escapeHtml(seo.title)}</title>`];
  for (const s of tagSpecs(seo)) {
    lines.push(`<${s.tag} ${s.key[0]}="${s.key[1]}" ${s.valueAttr}="${escapeHtml(s.value)}" />`);
  }
  if (seo.jsonLd) {
    lines.push(
      `<script type="application/ld+json" id="${JSONLD_ID}">${serializeJsonLd(seo.jsonLd)}</script>`,
    );
  }
  return lines.join(`\n${indent}`);
}

/** Browser: update the document head after a client-side route change. */
export function applySeo(seo: PageSeo): void {
  if (typeof document === "undefined") return;
  const head = document.head;
  document.title = seo.title;

  for (const s of tagSpecs(seo)) {
    const selector = `${s.tag}[${s.key[0]}="${s.key[1]}"]`;
    let el = head.querySelector(selector);
    if (!el) {
      el = document.createElement(s.tag);
      el.setAttribute(s.key[0], s.key[1]);
      head.appendChild(el);
    }
    if (el.getAttribute(s.valueAttr) !== s.value) el.setAttribute(s.valueAttr, s.value);
  }

  // Tags that only exist for indexable pages must not linger on a 404.
  if (!seo.canonical) {
    head.querySelector('link[rel="canonical"]')?.remove();
    head.querySelector('meta[property="og:url"]')?.remove();
  }

  let script = head.querySelector<HTMLScriptElement>(`script#${JSONLD_ID}`);
  if (!seo.jsonLd) {
    script?.remove();
    return;
  }
  const json = serializeJsonLd(seo.jsonLd);
  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = JSONLD_ID;
    head.appendChild(script);
  }
  if (script.textContent !== json) script.textContent = json;
}
