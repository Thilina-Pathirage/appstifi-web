"use client";

import { ArrowUpRight, BriefcaseBusiness, Clock3, Globe2, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const proof: Array<{ icon: LucideIcon; value: string; label: string }> = [
  { icon: BriefcaseBusiness, value: "50+", label: "products and platforms" },
  { icon: Globe2, value: "12", label: "markets reached" },
  { icon: Clock3, value: "5 yrs", label: "shipping software" },
  { icon: ShieldCheck, value: "4.9", label: "delivery rating" },
];

const process = [
  {
    phase: "01",
    title: "Shape",
    copy: "Define the customer, workflow, architecture, and release path before build pressure starts.",
  },
  {
    phase: "02",
    title: "Make",
    copy: "Design and engineer in one loop so interfaces, APIs, data, and cloud work land together.",
  },
  {
    phase: "03",
    title: "Scale",
    copy: "Tighten performance, observability, and delivery systems as the product earns real usage.",
  },
];

export function About() {
  const headingRef = useScrollAnimation<HTMLDivElement>();
  const proofRef = useScrollAnimation<HTMLDivElement>();
  const processRef = useScrollAnimation<HTMLDivElement>();

  return (
    <section className="relative border-t border-line px-5 py-24 sm:px-8 lg:py-32" id="about">
      <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="fade-left" ref={headingRef}>
          <p className="section-kicker mb-5">Studio</p>
          <h2 className="text-balance text-4xl font-semibold leading-tight text-paper sm:text-6xl">
            Product thinking, design craft, and engineering depth in one team.
          </h2>
          <p className="mt-7 max-w-xl text-base leading-8 text-muted sm:text-lg">
            Appstifi helps teams move from uncertain idea to polished release without
            losing clarity between strategy, design, and code.
          </p>
          <a
            className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-accent transition hover:text-paper"
            href="#services"
          >
            Explore capabilities
            <ArrowUpRight aria-hidden="true" size={18} />
          </a>
        </div>

        <div className="fade-right" ref={proofRef}>
          <div className="section-rule mb-8" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            {proof.map(({ icon: Icon, value, label }) => (
              <div className="border-b border-line pb-7" key={label}>
                <Icon aria-hidden="true" className="mb-7 text-accent" size={25} />
                <p className="text-5xl font-semibold leading-none text-paper">{value}</p>
                <p className="mt-3 text-sm font-medium leading-6 text-muted">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="fade-up relative mx-auto mt-24 grid max-w-7xl gap-10 lg:grid-cols-[0.35fr_1fr]"
        ref={processRef}
      >
        <div>
          <p className="section-kicker mb-4">How We Work</p>
          <p className="max-w-sm text-2xl font-semibold leading-tight text-paper">
            A calm delivery rhythm for high-pressure product work.
          </p>
        </div>
        <div className="relative grid gap-9 pl-8">
          <span aria-hidden="true" className="process-line" />
          {process.map((item, index) => (
            <div className={`fade-up delay-${(index + 1) * 100}`} key={item.phase}>
              <div className="flex flex-col gap-3 border-b border-line pb-8 sm:grid sm:grid-cols-[6rem_1fr]">
                <span className="text-sm font-bold text-accent">{item.phase}</span>
                <div>
                  <h3 className="text-2xl font-semibold text-paper">{item.title}</h3>
                  <p className="mt-3 max-w-2xl text-base leading-7 text-muted">{item.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
