import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BUNDLED_PROJECTS } from "@/src/data/projects";
import { placeName } from "@/src/content/ledger";
import type { PageLang } from "@/src/seo/routes";

/**
 * Four landmark projects from the ledger, shown right after the Home hero.
 * Places, years, areas and clients are read from public/kmc_projects.csv, so
 * they stay in step with the ledger; only the one-line summary is written here,
 * and it says nothing the ledger does not record.
 *
 * Short, factual statements like these are what search engines and AI answers
 * quote when someone asks what KMC has worked on.
 */
const LANDMARKS = [
  {
    match: /^AUBMC$/i,
    to: "/projects/aubmc",
    en: { name: "AUBMC", label: "American University of Beirut Medical Center", summary: "Roof waterproofing at the medical center on Bliss Street, Beirut." },
    ar: { name: "AUBMC", label: "المركز الطبي في الجامعة الأميركية في بيروت", summary: "عزل سطح المركز الطبي في شارع بلس، بيروت." },
  },
  {
    match: /^Palais De Justice$/i,
    to: "/projects/palais-de-justice",
    en: { name: "Palais de Justice", label: "Ministry of Public Works", summary: "Roof waterproofing at the courthouses of Beirut, Tripoli and Zahleh." },
    ar: { name: "قصر العدل", label: "وزارة الأشغال العامة", summary: "عزل أسطح قصور العدل في بيروت وطرابلس وزحلة." },
  },
  {
    match: /^(New )?Starco BLG$/i,
    to: "/projects/starco",
    en: { name: "Starco", label: "Commercial, Beirut", summary: "Roofs and joints of the Starco building, then of New Starco." },
    ar: { name: "ستاركو", label: "مبنى تجاري، بيروت", summary: "عزل الأسطح والفواصل في مبنى ستاركو، ثم في مبنى ستاركو الجديد." },
  },
  {
    match: /^Regie Lebanon$/i,
    to: "/projects/regie-liban",
    en: { name: "Régie Liban", label: "Government", summary: "Roof waterproofing in Batroun, then at the Tripoli, Ghazieh and Hadath sites." },
    ar: { name: "الريجي", label: "مؤسسة عامة", summary: "عزل السطح في البترون، ثم في مواقع طرابلس والغازية والحدث." },
  },
];

const UI = {
  en: {
    eyebrow: "From the project ledger",
    heading: "Landmark work",
    all: (n: number) => `See all ${n} projects`,
    years: "Years",
    year: "Year",
    area: "Area",
    place: "Location",
    more: "Case study",
    m2: "m²",
  },
  ar: {
    eyebrow: "من سجلّ المشاريع",
    heading: "مشاريع بارزة",
    all: (n: number) => `جميع المشاريع (${n}) · بالإنكليزية`,
    years: "السنوات",
    year: "السنة",
    area: "المساحة",
    place: "المكان",
    more: "التفاصيل (بالإنكليزية)",
    m2: "م²",
  },
} as const;

const unique = <T,>(xs: T[]) => [...new Set(xs)];

function factsFor(match: RegExp) {
  const rows = BUNDLED_PROJECTS.filter((p) => match.test(p.name));
  const years = unique(rows.map((p) => p.year).filter((y) => /^\d{4}$/.test(y))).sort();
  const area = rows.reduce((sum, p) => sum + (p.area_m2 ?? 0), 0);
  const places = unique(rows.flatMap((p) => p.location.split("/").map((s) => s.trim())).filter(Boolean));
  return { years, area, places };
}

export default function LandmarkWork({ lang = "en" }: { lang?: PageLang }) {
  const total = BUNDLED_PROJECTS.length;
  const t = UI[lang];
  return (
    <section aria-labelledby="landmark-work" className="bg-paper border-b border-blue-mist py-20 md:py-24">
      <div className="container-custom">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow mb-5">{t.eyebrow}</span>
            <h2 id="landmark-work" className="text-4xl md:text-5xl text-ink font-bold">{t.heading}</h2>
          </div>
          <Link
            to="/work"
            className="group inline-flex items-center gap-3 self-start border-b border-blue-ink/40 pb-1 text-[11px] font-bold uppercase tracking-[0.28em] text-blue-ink transition-colors hover:border-blue-ink md:self-auto"
          >
            {t.all(total)}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist sm:grid-cols-2 lg:grid-cols-4">
          {LANDMARKS.map((l) => {
            const { years, area, places } = factsFor(l.match);
            const copy = l[lang];
            return (
              <li key={l.to} className="flex flex-col bg-paper p-7 md:p-8">
                <p className={lang === "ar" ? "text-xs font-semibold text-ink-mute lg:min-h-[40px]" : "text-[10px] font-bold uppercase tracking-widest text-ink-mute lg:min-h-[30px]"}>{copy.label}</p>
                <h3 className="mt-3 text-2xl md:text-[1.7rem] leading-tight text-ink font-bold">
                  <Link to={l.to} className="hover:text-blue-ink">{copy.name}</Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{copy.summary}</p>
                <Link to={l.to} className="mt-3 mb-6 text-xs font-semibold text-blue-ink underline underline-offset-4">{t.more}</Link>
                <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-blue-mist pt-5 text-sm">
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-widest text-ink-mute">{years.length > 1 ? t.years : t.year}</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-ink"><span className="ltr">{years.join(" · ")}</span></dd>
                  </div>
                  {area > 0 && (
                    <div>
                      <dt className="text-[10px] font-bold uppercase tracking-widest text-ink-mute">{t.area}</dt>
                      <dd className="mt-1 font-display text-lg font-bold text-ink"><span className="ltr">{area.toLocaleString("en-US")} {t.m2}</span></dd>
                    </div>
                  )}
                  <div className="col-span-2">
                    <dt className="sr-only">{t.place}</dt>
                    <dd className="text-xs text-ink-soft">{places.map((pl) => placeName(pl, lang)).join(" · ")}</dd>
                  </div>
                </dl>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
