"use client";

import { ArrowDown, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import type { CSSProperties, PointerEvent } from "react";
import { brand } from "@/config/brand";

type HeroStyle = CSSProperties & {
  "--pointer-x": string;
  "--pointer-y": string;
};

const chartBars = [62, 48, 76, 54, 88, 68, 92, 72];
const feedItems = [
  "Discovery locked",
  "Design system live",
  "API latency 42ms",
  "Release candidate ready",
  "AI workflow shipped",
  "Cloud health green",
];

export function Hero() {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    event.currentTarget.style.setProperty("--pointer-x", x.toFixed(2));
    event.currentTarget.style.setProperty("--pointer-y", y.toFixed(2));
  };

  const heroStyle: HeroStyle = {
    "--pointer-x": "68",
    "--pointer-y": "34",
  };

  return (
    <section
      className="hero-stage relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 lg:flex lg:items-center lg:px-14 lg:pb-20 lg:pt-24"
      id="home"
      onPointerMove={handlePointerMove}
      style={heroStyle}
    >
      <div className="hero-lab" aria-hidden="true">
        <div className="lab-orbit" />
        <div className="lab-console">
          <div className="console-topbar">
            <span className="console-dot" />
            <span className="console-dot" />
            <span className="console-dot" />
            <span className="ml-auto text-xs font-semibold text-muted">Appstifi OS</span>
          </div>

          <div className="signal-grid">
            <div className="signal-main">
              <div className="product-window">
                <div className="product-rail">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <span className="rail-line" key={index} />
                  ))}
                </div>
                <div className="product-workspace">
                  <div className="flex items-center justify-between text-xs text-muted">
                    <span>Release confidence</span>
                    <span className="text-accent">98%</span>
                  </div>
                  <div className="product-chart">
                    {chartBars.map((height, index) => (
                      <span
                        className="chart-bar"
                        key={index}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                  <div className="grid gap-3">
                    <span className="code-line w-10/12" />
                    <span className="code-line w-7/12" />
                    <span className="code-line w-9/12" />
                    <span className="code-line w-6/12" />
                  </div>
                </div>
              </div>
            </div>

            <div className="signal-side">
              <div className="status-chip text-sm font-semibold text-paper">Live build</div>
              <div className="grid gap-3">
                <span className="meter-line w-11/12" />
                <span className="meter-line w-8/12" />
                <span className="meter-line w-10/12" />
              </div>
              <div className="mt-auto grid grid-cols-2 gap-2 text-xs text-muted">
                <span>Web</span>
                <span className="text-right text-paper">Ready</span>
                <span>Mobile</span>
                <span className="text-right text-paper">Queued</span>
                <span>AI</span>
                <span className="text-right text-accent">Live</span>
              </div>
            </div>

            <div className="signal-feed">
              <div className="feed-track text-xs font-medium text-muted">
                {[...feedItems, ...feedItems].map((item, index) => (
                  <span key={`${item}-${index}`}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-device">
          <div className="device-screen">
            <div className="flex items-center justify-between text-xs font-semibold text-paper">
              <span>Launch lane</span>
              <span className="text-accent">03</span>
            </div>
            <div className="device-list">
              <span className="device-item" />
              <span className="device-item" />
              <span className="device-item" />
              <span className="device-item" />
            </div>
          </div>
        </div>
      </div>

      <div className="hero-content relative z-10 max-w-7xl lg:mx-0 lg:w-full">
        <div className="max-w-3xl">
          <p className="hero-copy section-kicker hero-copy-delay-1 mb-5 inline-flex items-center gap-2">
            <Sparkles aria-hidden="true" size={16} />
            {brand.tagline}
          </p>
          <h1 className="hero-copy hero-copy-delay-2 text-balance text-5xl font-semibold leading-none text-paper sm:text-7xl lg:text-8xl">
            {brand.name}
          </h1>
          <p className="hero-copy hero-copy-delay-2 mt-6 max-w-2xl text-balance text-2xl font-medium leading-tight text-paper sm:text-4xl">
            Digital products engineered for sharper launches.
          </p>
          <p className="hero-copy hero-copy-delay-3 mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg">
            We partner with founders and operators to design, build, and scale the product
            systems that move a business forward.
          </p>

          <div className="hero-copy hero-copy-delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-accent px-6 text-sm font-bold text-ink transition duration-300 hover:-translate-y-0.5 hover:bg-paper"
              href="#services"
            >
              Start a build
              <ArrowRight aria-hidden="true" size={18} />
            </a>
            <a
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] border border-line px-6 text-sm font-bold text-paper transition duration-300 hover:-translate-y-0.5 hover:border-accent hover:text-accent"
              href="#about"
            >
              See the studio
              <ArrowDown aria-hidden="true" size={18} />
            </a>
          </div>

          <div className="hero-copy hero-copy-delay-3 mt-12 hidden max-w-2xl grid-cols-1 gap-4 border-y border-line py-5 text-sm text-muted sm:grid sm:grid-cols-3">
            {["Strategy to release", "Design systems", "Cloud and AI delivery"].map((item) => (
              <span className="flex items-center gap-2" key={item}>
                <CheckCircle2 aria-hidden="true" className="text-accent" size={17} />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>

      <a
        aria-label="Scroll to studio section"
        className="scroll-cue absolute bottom-7 left-1/2 z-10 hidden size-11 -translate-x-1/2 items-center justify-center rounded-[8px] border border-line text-accent backdrop-blur sm:flex"
        href="#about"
      >
        <ArrowDown aria-hidden="true" size={21} />
      </a>
    </section>
  );
}
