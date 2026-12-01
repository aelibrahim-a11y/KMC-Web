import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { enterFrom } from "@/src/lib/firstLoad";
import { WHATSAPP_CHAT_URL } from "@/src/lib/enquiry";
import { CASE_STUDIES } from "@/src/content/caseStudies";
import { BUNDLED_PROJECTS } from "@/src/data/projects";
import { CASE_STUDY_SLUGS, caseStudyFor, displayName } from "@/src/content/ledger";
import { normalizePath } from "@/src/seo/routes";
import NotFound from "./NotFound";

/** One case study from src/content/caseStudies.ts. */
export default function CaseStudy() {
  const path = normalizePath(useLocation().pathname);
  const c = CASE_STUDIES[path];
  if (!c) return <NotFound />;

  // Other work in the same sector, newest first, without this project's own rows.
  const more = BUNDLED_PROJECTS.filter((p) => p.sector === c.relatedSector && !c.ledgerNames.test(p.name))
    .sort((a, b) => Number(b.year) - Number(a.year))
    .slice(0, 6);
  const others = CASE_STUDY_SLUGS.map(([, slug]) => slug).filter((slug) => slug !== path);
  const whatsapp = `${WHATSAPP_CHAT_URL}?text=${encodeURIComponent(`Hello KMC, I saw the ${c.name} case study and would like to discuss a project.`)}`;

  return (
    <motion.div initial={enterFrom({ opacity: 0 })} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-paper">
      <article>
        <header className="pt-20 pb-16 md:pt-24">
          <div className="container-custom">
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-ink-mute">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link to="/" className="hover:text-blue-ink">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><Link to="/work" className="hover:text-blue-ink">Work</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink-soft">{c.name}</li>
              </ol>
            </nav>
            <h1 className="text-5xl md:text-8xl text-ink font-bold">
              <span className="eyebrow mb-8 font-body leading-normal">Case study · {c.sector}</span>
              {c.name}
            </h1>
            <p className="mt-6 max-w-3xl font-display text-2xl italic text-blue md:text-3xl">{c.subtitle}</p>
            <p className="mt-10 max-w-3xl text-lg leading-relaxed text-ink-soft">{c.intro}</p>
          </div>
        </header>

        <section aria-labelledby="facts" className="border-y border-blue-mist bg-paper-2 py-16">
          <div className="container-custom">
            <h2 id="facts" className="mb-8 text-3xl text-ink font-bold">From the project ledger</h2>
            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-blue-mist bg-blue-mist sm:grid-cols-2 lg:grid-cols-3">
              {c.facts.map((f) => (
                <div key={f.label} className="bg-paper p-6">
                  <dt className="text-xs font-bold uppercase tracking-widest text-ink-mute">{f.label}</dt>
                  <dd className="mt-2 font-display text-lg font-bold text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <div className="container-custom max-w-4xl py-20">
          {c.sections.map((s) => (
            <section key={s.heading} className="mb-14 last:mb-0">
              <h2 className="text-3xl md:text-4xl text-ink font-bold">{s.heading}</h2>
              {s.paragraphs.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-lg leading-relaxed text-ink-soft">{p}</p>
              ))}
            </section>
          ))}
        </div>
      </article>

      {more.length > 0 && (
        <section className="border-t border-blue-mist py-20">
          <div className="container-custom">
            <h2 className="text-3xl md:text-4xl text-ink font-bold">More {c.relatedSector.toLowerCase()} work in the ledger</h2>
            <ul className="mt-10 divide-y divide-blue-mist border-y border-blue-mist">
              {more.map((p) => {
                const study = caseStudyFor(p);
                return (
                  <li key={p.id} className="flex flex-wrap items-baseline justify-between gap-4 py-4">
                    <span className="font-semibold text-ink">
                      {study ? <Link to={study} className="text-blue-ink underline underline-offset-4">{displayName(p, "en")}</Link> : displayName(p, "en")}
                      <span className="ms-3 text-sm font-normal text-ink-soft">{p.location}</span>
                    </span>
                    <span className="text-sm text-ink-soft">
                      {p.year}
                      {p.area_m2 ? ` · ${p.area_m2.toLocaleString("en-US")} m²` : ""}
                    </span>
                  </li>
                );
              })}
            </ul>
            <Link to="/work" className="group mt-8 inline-flex items-center gap-2 font-semibold text-blue-ink">
              See the full project ledger
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>
      )}

      <section className="bg-ink py-20 text-paper">
        <div className="container-custom flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl text-paper font-bold">A building like this one?</h2>
            <p className="mt-4 text-lg text-paper/75">
              Tell us about the building and the problem. We'll arrange an inspection and set out the options.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-sm bg-paper px-8 py-4 text-sm font-semibold text-ink transition-colors hover:bg-white">
                Message us on WhatsApp
              </a>
              <Link to="/contact" className="rounded-sm border border-paper/40 px-8 py-4 text-sm font-semibold text-paper transition-colors hover:border-paper">
                Contact page
              </Link>
            </div>
          </div>
          <nav aria-label="Other case studies">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-paper/70">Other case studies</p>
            <ul className="space-y-2">
              {others.map((slug) => (
                <li key={slug}>
                  <Link to={slug} className="group inline-flex items-center gap-2 font-semibold text-paper hover:text-gold-soft">
                    {CASE_STUDIES[slug].name}
                    <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </motion.div>
  );
}
