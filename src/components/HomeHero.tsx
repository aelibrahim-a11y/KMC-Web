import { useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { enterFrom } from "@/src/lib/firstLoad";
import { HERO_IMAGE } from "@/src/data/heroImage";

/**
 * Full-width Home hero: a flood-test photograph under an ink overlay, with the
 * headline anchored to the bottom left.
 *
 * The section runs up behind the site header (Home pulls it up by the header's
 * height), so the header switches to its light-on-dark state while this is in
 * view. See `onHero` in Header.tsx.
 */
export interface HeroCopy {
  eyebrow: string;
  title: ReactNode;
  accent: string;
  intro: string;
  primary: { label: string; to: string };
  secondary: { label: string; to: string };
  stats: { label: string; value: string; accent?: boolean }[];
  captionLabel: string;
  caption: string;
}

export const englishHero = (projectCount: number): HeroCopy => ({
  eyebrow: "Waterproofing in Lebanon · Since 1971",
  title: "Five Decades.",
  accent: "Still dry.",
  intro:
    "Professional waterproofing consultancy and application for Lebanon's most complex structures. We engineer and seal structural envelopes against ground-water and climate.",
  primary: { label: "Start the conversation", to: "/contact" },
  secondary: { label: "See the project ledger", to: "/work" },
  stats: [
    { label: "Foundation Year", value: "1971" },
    { label: "Certified Works", value: `${projectCount}+` },
    { label: "Dry Record", value: "100%", accent: true },
  ],
  captionLabel: "Flood test",
  caption: "Before handover, water is held on the finished membrane and its level is measured.",
});

export default function HomeHero({ projectCount, copy }: { projectCount: number; copy?: HeroCopy }) {
  const c = copy ?? englishHero(projectCount);
  // Latin type is set in tracked capitals; Arabic has neither, so it gets plain, larger labels.
  const latin = !copy;
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // The photograph drifts a little slower than the page; the text lets go first.
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "12%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const { portrait, landscape, alt } = HERO_IMAGE;

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-paper"
    >
      <motion.div style={{ y: imageY }} className="absolute inset-0 -z-20">
        <picture className="block h-full w-full">
          <source media={portrait.media} srcSet={portrait.src} width={portrait.width} height={portrait.height} type="image/webp" />
          <img
            src={landscape.src}
            srcSet={landscape.srcSet}
            sizes={landscape.sizes}
            width={landscape.width}
            height={landscape.height}
            alt={alt}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
      </motion.div>
      <div aria-hidden="true" className="hero-overlay absolute inset-0 -z-10" />

      <motion.div style={{ opacity: contentOpacity }} className="container-custom w-full pt-32 pb-8 md:pt-44 md:pb-10">
        <motion.h1
          initial={enterFrom({ opacity: 0, y: 30 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className={latin ? "text-[clamp(54px,min(8vw,13.5vh),104px)] leading-[0.9] font-bold text-paper" : "text-[clamp(40px,min(6.2vw,11vh),84px)] leading-[1.3] font-bold text-paper"}
        >
          {/* Eyebrow sits inside the h1 so the main heading names the service and country */}
          <span className="mb-6 flex items-center gap-4 font-body leading-normal sm:mb-7">
            <span className="hidden h-[1px] w-8 bg-gold-soft sm:block" />
            <span className={latin ? "text-[10px] font-bold uppercase tracking-[0.26em] text-gold-soft sm:text-[11px] sm:tracking-[0.4em]" : "text-sm font-semibold text-gold-soft sm:text-base"}>{c.eyebrow}</span>
          </span>
          {c.title}<br />
          <span className="italic-accent font-medium text-blue-soft">{c.accent}</span>
        </motion.h1>

        <motion.p
          initial={enterFrom({ opacity: 0, y: 20 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-6 max-w-lg text-base leading-relaxed text-paper/90 sm:mt-8 sm:text-lg"
        >
          {c.intro}
        </motion.p>

        <motion.div
          initial={enterFrom({ opacity: 0, y: 20 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6 sm:mt-10"
        >
          <Link
            to={c.primary.to}
            className={`inline-flex items-center rounded-sm bg-paper px-9 py-5 text-ink transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft ${latin ? "text-[11px] font-bold uppercase tracking-[0.28em]" : "text-base font-semibold"}`}
          >
            {c.primary.label}
          </Link>
          <Link
            to={c.secondary.to}
            className={`group inline-flex items-center gap-3 border-b border-paper/40 pb-1 text-paper transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-soft ${latin ? "text-[11px] font-bold uppercase tracking-[0.28em]" : "text-base font-semibold"}`}
          >
            {c.secondary.label}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </motion.div>

        <motion.div
          initial={enterFrom({ opacity: 0 })}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-col gap-7 border-t border-paper/25 pt-6 sm:mt-14 sm:pt-7 md:mt-16 lg:flex-row lg:items-end lg:gap-20"
        >
          <dl className="flex items-start gap-x-7 sm:gap-x-14">
            {c.stats.map((st) => (
              <div key={st.label} className="flex flex-col-reverse">
                <dt className={latin ? "mt-1 text-[10px] font-bold uppercase tracking-widest text-paper/75" : "mt-1 text-sm text-paper/80"}>{st.label}</dt>
                <dd className={`font-display text-3xl font-bold sm:text-4xl ${st.accent ? "text-gold-soft" : "text-paper"}`}>
                  <span className="ltr">{st.value}</span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Says what the photograph shows: without it, standing water on a roof reads as the problem, not the proof.
              Kept clear of the bottom-right corner, where the WhatsApp button floats. */}
          <p className={`max-w-[16rem] leading-relaxed text-paper/80 sm:max-w-xs lg:border-s lg:border-paper/25 lg:ps-8 ${latin ? "text-[12px]" : "text-sm"}`}>
            <span className={latin ? "mb-1 block text-[10px] font-bold uppercase tracking-[0.3em] text-gold-soft" : "mb-1 block text-sm font-semibold text-gold-soft"}>{c.captionLabel}</span>
            {c.caption}
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
