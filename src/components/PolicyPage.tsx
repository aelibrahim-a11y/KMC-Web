import type { ReactNode } from "react";
import { motion } from "motion/react";
import { enterFrom } from "@/src/lib/firstLoad";

export interface PolicySection {
  heading: string;
  body: ReactNode;
}

/** Shared layout for the short Legal and Privacy pages. */
export default function PolicyPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: PolicySection[];
}) {
  return (
    <motion.div
      initial={enterFrom({ opacity: 0 })}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-paper"
    >
      <article className="container-custom pt-24 pb-16">
        <header className="max-w-3xl mb-16">
          <span className="eyebrow mb-8">{eyebrow}</span>
          <h1 className="text-5xl md:text-7xl text-ink mb-8">{title}</h1>
          <p className="text-ink-soft text-lg leading-relaxed">{intro}</p>
          <p className="mt-6 text-xs font-bold uppercase tracking-widest text-ink-mute">Last updated {updated}</p>
        </header>
        <div className="max-w-3xl border-t border-blue-mist">
          {sections.map((s) => (
            <section key={s.heading} className="py-10 border-b border-blue-mist">
              <h2 className="text-2xl md:text-3xl text-ink mb-4">{s.heading}</h2>
              <div className="space-y-4 text-ink-soft leading-relaxed">{s.body}</div>
            </section>
          ))}
        </div>
      </article>
    </motion.div>
  );
}
