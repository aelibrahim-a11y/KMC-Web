import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Plus } from "lucide-react";
import { enterFrom } from "@/src/lib/firstLoad";
import { WHATSAPP_CHAT_URL } from "@/src/lib/enquiry";
import { SITE, absoluteUrl } from "@/src/seo/site";
import { findRoute, publicPath } from "@/src/seo/routes";
import type { ServiceContent } from "@/src/content/services";
import type { LedgerFilter } from "@/src/content/ledger";
import { caseStudyFor, displayName, ledgerFacts, ledgerMatches, mostRecent, placeName, topByArea } from "@/src/content/ledger";

const UI = {
  en: {
    home: "Home",
    whatsapp: "Message us on WhatsApp",
    contact: "Contact page",
    contactTo: "/contact",
    call: "Call",
    count: (n: number, f: LedgerFilter) =>
      `${n} ${f === "roof" ? "roof projects" : f === "below-ground" ? "below-ground and parking projects" : "repair and maintenance jobs"} in the ledger`,
    area: (a: string) => `${a} m² recorded`,
    since: (y: number) => `First recorded in ${y}`,
    cols: ["Project", "Place", "Year", "Area"],
    caseStudy: "Case study",
    fullLedger: "See the full project ledger",
    related: "Related pages",
    m2: "m²",
  },
  ar: {
    home: "الرئيسية",
    whatsapp: "تواصل عبر واتساب",
    contact: "صفحة التواصل",
    contactTo: "/ar/contact",
    call: "اتّصل",
    count: (n: number, f: LedgerFilter) =>
      f === "roof" ? `الأسطح في سجلّ المشاريع: ${n}` : f === "below-ground" ? `مشاريع تحت الأرض ومواقف: ${n}` : `أعمال الإصلاح والصيانة في السجلّ: ${n}`,
    area: (a: string) => `المساحة الموثّقة: ${a} م²`,
    since: (y: number) => `أوّل مشروع: ${y}`,
    cols: ["المشروع", "المكان", "السنة", "المساحة"],
    caseStudy: "تفاصيل المشروع (بالإنكليزية)",
    fullLedger: "السجلّ الكامل (بالإنكليزية)",
    related: "صفحات ذات صلة",
    m2: "م²",
  },
} as const;

const jsonLd = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export default function ServiceLanding({ path, content: c }: { path: string; content: ServiceContent }) {
  const t = UI[c.lang];
  const route = findRoute(path);
  const pageUrl = absoluteUrl(publicPath(route));
  const matches = ledgerMatches(c.ledger.filter);
  const facts = ledgerFacts(matches);
  const rows = c.ledger.order === "area" ? topByArea(matches, 8) : mostRecent(matches, 8);
  const whatsapp = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(c.cta.whatsapp)}`;
  const arrow = "transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: route.label,
    serviceType: c.serviceType,
    description: route.description,
    url: pageUrl,
    inLanguage: c.lang,
    provider: { "@id": `${SITE.url}/#organization` },
    areaServed: { "@type": "Country", name: SITE.countryName },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${pageUrl}#faq`,
    inLanguage: c.lang,
    mainEntity: c.faq.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <motion.div initial={enterFrom({ opacity: 0 })} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-paper">
      {/* Hero */}
      <section className="pt-20 pb-20 md:pt-24">
        <div className="container-custom">
          <nav aria-label={c.lang === "ar" ? "مسار الصفحة" : "Breadcrumb"} className="mb-10 text-sm text-ink-mute">
            <ol className="flex flex-wrap items-center gap-2">
              <li><Link to={c.lang === "ar" ? "/ar/" : "/"} className="hover:text-blue-ink">{t.home}</Link></li>
              {route.parent && (
                <>
                  <li aria-hidden="true">/</li>
                  <li><Link to={route.parent.path} className="hover:text-blue-ink">{route.parent.label}</Link></li>
                </>
              )}
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink-soft">{route.label}</li>
            </ol>
          </nav>

          <h1 className="text-5xl md:text-7xl text-ink max-w-5xl font-bold">
            <span className="eyebrow mb-8 font-body leading-normal">{c.eyebrow}</span>
            {c.title}
            <br />
            <span className="italic-accent font-medium">{c.accent}</span>
          </h1>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              {c.intro.map((p) => (
                <p key={p.slice(0, 24)} className="text-lg leading-relaxed text-ink-soft">{p}</p>
              ))}
            </div>
            <aside className="lg:col-span-5">
              <div className="rounded-sm border border-blue-mist bg-paper-2 p-8">
                <ul className="space-y-3 text-sm text-ink-2">
                  <li className="font-semibold">{t.count(facts.count, c.ledger.filter)}</li>
                  {c.ledger.filter === "roof" && facts.area > 0 && <li>{t.area(facts.area.toLocaleString("en-US"))}</li>}
                  {facts.since && <li>{t.since(facts.since)}</li>}
                </ul>
                <div className="mt-8 flex flex-col gap-3">
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-sm bg-blue-deep px-6 py-4 text-sm font-semibold text-white transition-colors hover:bg-ink"
                  >
                    {t.whatsapp}
                  </a>
                  <Link to={t.contactTo} className="inline-flex items-center justify-center rounded-sm border border-blue-soft px-6 py-4 text-sm font-semibold text-ink transition-colors hover:border-blue-ink hover:text-blue-ink">
                    {t.contact}
                  </Link>
                  <a href={`tel:${SITE.phone}`} className="text-center text-sm text-ink-soft hover:text-blue-ink">
                    {t.call} <span className="ltr">{SITE.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Signs */}
      <section className="border-y border-blue-mist bg-paper-2 py-20 md:py-24">
        <div className="container-custom">
          <h2 className="mb-12 text-4xl md:text-5xl text-ink font-bold">{c.signs.heading}</h2>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist sm:grid-cols-2 lg:grid-cols-3">
            {c.signs.items.map((s) => (
              <div key={s.title} className="bg-paper p-7">
                <h3 className="text-xl text-ink font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process: a real sequence, so the steps are numbered */}
      <section className="py-20 md:py-24">
        <div className="container-custom">
          <h2 className="mb-12 text-4xl md:text-5xl text-ink font-bold">{c.process.heading}</h2>
          <ol className="grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {c.process.steps.map((s, i) => (
              <li key={s.title} className="flex gap-6">
                <span aria-hidden="true" className="font-display text-3xl font-bold text-gold-ink leading-none">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="text-xl text-ink font-bold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {c.note && (
            <div className="mt-14 flex flex-col gap-4 rounded-sm border border-blue-soft bg-paper-2 p-7 md:flex-row md:items-center md:justify-between">
              <p className="max-w-2xl text-ink-soft">{c.note.text}</p>
              <Link to={c.note.link.to} className="group inline-flex shrink-0 items-center gap-2 font-semibold text-blue-ink">
                {c.note.link.label}
                <ArrowRight size={16} className={arrow} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Systems */}
      {c.systems && (
        <section className="bg-ink py-20 md:py-24 text-paper">
          <div className="container-custom">
            <h2 className="text-4xl md:text-5xl text-paper font-bold">{c.systems.heading}</h2>
            {c.systems.intro && <p className="mt-4 max-w-2xl text-lg text-paper/75">{c.systems.intro}</p>}
            <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
              {c.systems.items.map((s) => (
                <div key={s.title} className="border-t border-paper/15 pt-6">
                  <h3 className="text-2xl text-paper font-bold">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-paper/75">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* From the ledger */}
      <section className="py-20 md:py-24">
        <div className="container-custom">
          <h2 className="text-4xl md:text-5xl text-ink font-bold">{c.ledger.heading}</h2>
          <p className="mt-4 max-w-2xl text-ink-soft">{c.ledger.intro}</p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-start">
              <thead>
                <tr className="border-b border-blue-soft text-xs font-bold uppercase tracking-widest text-ink-mute">
                  {t.cols.map((col, i) => (
                    <th key={col} scope="col" className={`py-3 pe-4 font-bold ${i === 3 ? "text-end" : "text-start"}`}>{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((p) => {
                  const study = caseStudyFor(p);
                  return (
                    <tr key={p.id} className="border-b border-blue-mist">
                      <td className="py-4 pe-4">
                        <span className="ltr font-semibold text-ink">{displayName(p, c.lang)}</span>
                        {study && (
                          <Link to={study} className="ms-3 text-xs font-semibold text-blue-ink underline underline-offset-4">{t.caseStudy}</Link>
                        )}
                      </td>
                      <td className="py-4 pe-4 text-ink-soft">{placeName(p.location, c.lang)}</td>
                      <td className="py-4 pe-4 text-ink-soft"><span className="ltr">{p.year}</span></td>
                      <td className="py-4 text-end text-ink-soft">
                        {p.area_m2 ? <span className="ltr">{p.area_m2.toLocaleString("en-US")} {t.m2}</span> : "–"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <Link to="/work" className="group mt-8 inline-flex items-center gap-2 font-semibold text-blue-ink">
            {t.fullLedger}
            <ArrowRight size={16} className={arrow} />
          </Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-y border-blue-mist bg-paper-2 py-20 md:py-24">
        <div className="container-custom max-w-4xl">
          <h2 className="mb-10 text-4xl md:text-5xl text-ink font-bold">{c.faq.heading}</h2>
          <div className="divide-y divide-blue-mist border-y border-blue-mist">
            {c.faq.items.map((f) => (
              <details key={f.q} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-xl text-ink font-bold">{f.q}</h3>
                  <Plus aria-hidden="true" size={20} className="mt-1 shrink-0 text-blue-ink transition-transform group-open:rotate-45" />
                </summary>
                <p className="mt-4 max-w-3xl leading-relaxed text-ink-soft">{f.a}</p>
              </details>
            ))}
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(faqSchema)} />
        </div>
      </section>

      {/* Call to action */}
      <section className="py-24 md:py-32">
        <div className="container-custom max-w-3xl text-center">
          <h2 className="text-4xl md:text-6xl text-ink font-bold">{c.cta.heading}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">{c.cta.text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-sm bg-blue-deep px-9 py-5 text-sm font-semibold text-white transition-colors hover:bg-ink"
            >
              {t.whatsapp}
            </a>
            <Link to={t.contactTo} className="inline-flex items-center rounded-sm border border-blue-soft px-9 py-5 text-sm font-semibold text-ink transition-colors hover:border-blue-ink hover:text-blue-ink">
              {t.contact}
            </Link>
          </div>
          <nav aria-label={t.related} className="mt-16 border-t border-blue-mist pt-8">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-ink-mute">{t.related}</p>
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3">
              {c.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="group inline-flex items-center gap-2 font-semibold text-blue-ink">
                    {r.label}
                    <ArrowRight size={14} className={arrow} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(serviceSchema)} />
    </motion.div>
  );
}
