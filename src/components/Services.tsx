"use client";

import {
  BrainCircuit,
  CloudCog,
  CodeXml,
  DatabaseZap,
  MonitorSmartphone,
  Palette,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const services: Array<{
  icon: LucideIcon;
  title: string;
  label: string;
  description: string;
  outputs: string[];
}> = [
  {
    icon: MonitorSmartphone,
    title: "Product apps",
    label: "Web and mobile",
    description:
      "Responsive web platforms and native-feeling mobile experiences built around real user flows.",
    outputs: ["Customer portals", "SaaS products", "Mobile MVPs"],
  },
  {
    icon: Palette,
    title: "Interface systems",
    label: "UX and UI",
    description:
      "Product interfaces, design systems, and interaction patterns that keep teams consistent.",
    outputs: ["UX flows", "Design systems", "Prototype validation"],
  },
  {
    icon: DatabaseZap,
    title: "Backend foundations",
    label: "APIs and data",
    description:
      "Secure APIs, integrations, dashboards, and data flows that can support scale.",
    outputs: ["API platforms", "Data models", "Admin systems"],
  },
  {
    icon: CloudCog,
    title: "Cloud delivery",
    label: "DevOps",
    description:
      "Deployment pipelines, observability, and cloud architecture for confident releases.",
    outputs: ["CI/CD", "Monitoring", "Infrastructure"],
  },
  {
    icon: BrainCircuit,
    title: "AI workflows",
    label: "Applied AI",
    description:
      "AI features and automations grounded in the places your product already creates value.",
    outputs: ["Agents", "Document flows", "Decision tools"],
  },
  {
    icon: CodeXml,
    title: "Engineering lift",
    label: "Scale support",
    description:
      "Focused engineering support for teams that need to modernize, stabilize, or accelerate.",
    outputs: ["Refactors", "Performance", "Quality systems"],
  },
];

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const headingRef = useScrollAnimation<HTMLDivElement>();
  const matrixRef = useScrollAnimation<HTMLDivElement>();
  const active = services[activeIndex];
  const ActiveIcon = active.icon;

  return (
    <section className="px-5 py-24 sm:px-8 lg:py-32" id="services">
      <div className="mx-auto max-w-7xl">
        <div className="fade-up max-w-3xl" ref={headingRef}>
          <p className="section-kicker mb-5">Services</p>
          <h2 className="text-balance text-4xl font-semibold leading-tight text-paper sm:text-6xl">
            Capability where product momentum usually slows down.
          </h2>
          <p className="mt-7 max-w-2xl text-base leading-8 text-muted sm:text-lg">
            Pick the lane you need now, then expand the team as the product earns more
            complexity.
          </p>
        </div>

        <div
          className="fade-up mt-14 grid overflow-hidden border-y border-line lg:grid-cols-[0.95fr_1.05fr]"
          ref={matrixRef}
        >
          <div>
            {services.map(({ icon: Icon, title, label }, index) => (
              <button
                aria-pressed={activeIndex === index}
                className={`service-button flex w-full items-center gap-4 px-4 py-5 text-left ${
                  activeIndex === index ? "is-active" : ""
                }`}
                key={title}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                type="button"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-[8px] border border-line text-accent">
                  <Icon aria-hidden="true" size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-semibold text-paper">{title}</span>
                  <span className="mt-1 block text-sm text-muted">{label}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-line p-4 lg:border-l lg:border-t-0 lg:p-7">
            <div className="service-detail flex min-h-full flex-col p-6 sm:p-8">
              <div className="mb-10 flex items-start justify-between gap-6">
                <div>
                  <p className="section-kicker mb-4">{active.label}</p>
                  <h3 className="text-4xl font-semibold leading-tight text-paper">{active.title}</h3>
                </div>
                <span className="hidden size-14 shrink-0 items-center justify-center rounded-[8px] bg-accent text-ink sm:flex">
                  <ActiveIcon aria-hidden="true" size={27} />
                </span>
              </div>

              <p className="max-w-2xl text-base leading-8 text-muted sm:text-lg">
                {active.description}
              </p>

              <div className="mt-auto pt-10">
                <p className="mb-4 text-sm font-bold text-paper">Typical outputs</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {active.outputs.map((output) => (
                    <span
                      className="rounded-[8px] border border-line bg-ink/35 px-4 py-3 text-sm font-semibold text-paper"
                      key={output}
                    >
                      {output}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
