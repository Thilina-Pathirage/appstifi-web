"use client";

import { ArrowRight, CircleDot, Rocket, Sparkles, Workflow } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const horizons: Array<{
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  bullets: string[];
}> = [
  {
    icon: CircleDot,
    label: "Now",
    title: "Focused product teams",
    description:
      "Small teams that can own the path from discovery to release without handoff drag.",
    bullets: ["MVP and V1 launches", "Design systems", "API foundations"],
  },
  {
    icon: Workflow,
    label: "Next",
    title: "AI inside daily work",
    description:
      "Practical intelligence placed inside the workflows where teams lose the most time.",
    bullets: ["Agentic workflows", "Internal tools", "Decision support"],
  },
  {
    icon: Rocket,
    label: "Beyond",
    title: "Global software from Sri Lanka",
    description:
      "A studio known for resilient digital products that serve teams across regions.",
    bullets: ["Long-term partnerships", "Product operations", "Continuous scaling"],
  },
];

export function Vision() {
  const [activeIndex, setActiveIndex] = useState(0);
  const copyRef = useScrollAnimation<HTMLDivElement>();
  const panelRef = useScrollAnimation<HTMLDivElement>();
  const active = horizons[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32" id="vision">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="fade-left" ref={copyRef}>
          <p className="section-kicker mb-5">Vision</p>
          <h2 className="text-balance text-4xl font-semibold leading-tight text-paper sm:text-6xl">
            Faster teams, calmer systems, better products.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            We see product engineering as a long-term operating advantage, not a one-off
            project line item.
          </p>
        </div>

        <div className="fade-right vision-panel overflow-hidden" ref={panelRef}>
          <div className="grid grid-cols-3 border-b border-line">
            {horizons.map(({ label }, index) => (
              <button
                aria-pressed={activeIndex === index}
                className={`roadmap-button h-14 text-sm font-bold ${
                  activeIndex === index ? "is-active" : ""
                }`}
                key={label}
                onClick={() => setActiveIndex(index)}
                type="button"
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid gap-10 p-6 sm:p-9 lg:grid-cols-[0.55fr_1fr]">
            <div className="flex aspect-square min-h-64 items-center justify-center rounded-[8px] border border-line bg-ink/45">
              <div className="relative flex size-40 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-accent/25" />
                <span className="absolute inset-7 rounded-full border border-paper/10" />
                <span className="absolute inset-14 rounded-full bg-accent/15 blur-xl" />
                <ActiveIcon aria-hidden="true" className="relative text-accent" size={58} />
              </div>
            </div>

            <div className="self-center">
              <p className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-accent">
                <Sparkles aria-hidden="true" size={16} />
                {active.label}
              </p>
              <h3 className="text-3xl font-semibold leading-tight text-paper sm:text-5xl">
                {active.title}
              </h3>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted">{active.description}</p>

              <ul className="mt-8 grid gap-4">
                {active.bullets.map((bullet) => (
                  <li className="flex items-center gap-3 text-sm font-semibold text-paper" key={bullet}>
                    <ArrowRight aria-hidden="true" className="text-accent" size={17} />
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
