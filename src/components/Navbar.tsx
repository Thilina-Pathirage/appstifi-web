"use client";

import { Menu, X, Zap } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useState } from "react";
import { brand } from "@/config/brand";

type NavStyle = CSSProperties & {
  "--scroll-progress": number;
};

export function Navbar() {
  const [activeHref, setActiveHref] = useState<string>(brand.nav[0].href);
  const [isOpen, setIsOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const updateNavState = () => {
      cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const scrollPosition = window.scrollY + 150;
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        let currentHref: string = brand.nav[0].href;

        for (const item of brand.nav) {
          const target = document.querySelector(item.href);

          if (target instanceof HTMLElement && target.offsetTop <= scrollPosition) {
            currentHref = item.href;
          }
        }

        setActiveHref(currentHref);
        setScrollProgress(scrollable > 0 ? window.scrollY / scrollable : 0);
      });
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  const handleNavigate = (href: string) => {
    const target = document.querySelector(href);

    setIsOpen(false);

    if (target instanceof HTMLElement) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

  return (
    <header
      className="nav-surface fixed left-0 top-0 z-50 w-full backdrop-blur-xl"
      style={{ "--scroll-progress": scrollProgress } as NavStyle}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-[var(--nav-height)] w-full max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <a
          aria-label={`${brand.name} home`}
          className="group flex items-center gap-3 font-semibold text-paper"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            handleNavigate("#home");
          }}
        >
          <span className="flex size-9 items-center justify-center rounded-[8px] border border-line bg-paper/5 text-accent transition duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
            <Zap aria-hidden="true" size={18} />
          </span>
          <span className="text-xl font-bold">{brand.name}</span>
        </a>

        <div className="hidden items-center gap-1 rounded-[8px] border border-line bg-paper/[0.03] p-1 md:flex">
          {brand.nav.map((item) => {
            const isActive = activeHref === item.href;

            return (
              <a
                className={`rounded-[7px] px-3 py-2 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "bg-paper text-ink"
                    : "text-muted hover:bg-paper/[0.06] hover:text-paper"
                }`}
                href={item.href}
                key={item.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNavigate(item.href);
                }}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          className="hidden h-10 items-center justify-center rounded-[8px] bg-accent px-4 text-sm font-bold text-ink transition duration-300 hover:bg-paper lg:inline-flex"
          href={`mailto:${brand.contact.email}`}
        >
          Let&apos;s talk
        </a>

        <button
          aria-expanded={isOpen}
          aria-label="Toggle menu"
          className="flex size-11 items-center justify-center rounded-[8px] border border-line bg-paper/[0.04] text-paper md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
        </button>
      </nav>

      <div className="nav-progress h-px bg-accent" />

      <div
        aria-hidden={!isOpen}
        className={`mobile-nav-panel overflow-hidden backdrop-blur-xl transition-[max-height,opacity,visibility] duration-300 md:hidden ${
          isOpen ? "visible max-h-[32rem] opacity-100" : "invisible max-h-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
          {brand.nav.map((item) => (
            <a
              className={`rounded-[8px] px-4 py-3 text-base font-semibold transition-colors ${
                activeHref === item.href
                  ? "bg-paper text-ink"
                  : "text-muted hover:bg-paper/[0.06] hover:text-paper"
              }`}
              href={item.href}
              key={item.href}
              onClick={(event) => {
                event.preventDefault();
                handleNavigate(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
          <a
            className="mt-2 inline-flex h-11 items-center justify-center rounded-[8px] bg-accent px-4 text-sm font-bold text-ink"
            href={`mailto:${brand.contact.email}`}
          >
            Let&apos;s talk
          </a>
        </div>
      </div>
    </header>
  );
}
