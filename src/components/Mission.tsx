"use client";

import { Blocks, Code2, Gauge, ShieldCheck, Target } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const principles: Array<{
  icon: LucideIcon;
  title: string;
  description: string;
}> = [
  {
    icon: Target,
    title: "Outcome-first scope",
    description: "Every sprint maps to a decision, release, metric, or operational improvement.",
  },
  {
    icon: Code2,
    title: "Readable foundations",
    description: "Code, APIs, and systems stay understandable enough for the next team to move fast.",
  },
  {
    icon: Gauge,
    title: "Performance as a feature",
    description: "Interfaces feel responsive, builds stay lean, and critical flows get measured early.",
  },
  {
    icon: ShieldCheck,
    title: "Release confidence",
    description: "Quality gates, observability, and handoff discipline are built into the delivery rhythm.",
  },
];

export function Mission() {
  const copyRef = useScrollAnimation<HTMLDivElement>();
  const listRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="mission-field relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="mission">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="fade-left lg:sticky lg:top-32 lg:self-start" ref={copyRef}>
          <p className="section-kicker mb-5">Mission</p>
          <h2 className="text-balance text-4xl font-semibold leading-tight text-paper sm:text-6xl">
            Ship software that can carry real business weight.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            We turn meaningful product bets into dependable systems people can use,
            trust, and extend.
          </p>
        </div>

        <div className="fade-right" ref={listRef}>
          <div className="flex items-center gap-3 border-b border-line pb-6 text-sm font-bold text-accent">
            <Blocks aria-hidden="true" size={18} />
            Operating principles
          </div>
          <div>
            {principles.map(({ icon: Icon, title, description }) => (
              <article
                className="principle-row grid gap-5 py-8 sm:grid-cols-[3rem_1fr]"
                key={title}
              >
                <div className="flex size-10 items-center justify-center rounded-[8px] border border-line text-accent">
                  <Icon aria-hidden="true" size={21} />
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-paper">{title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
