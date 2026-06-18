import { Github, Linkedin, Mail, MapPin, Twitter, Zap } from "lucide-react";
import { brand } from "@/config/brand";

const socials = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "Twitter", href: "https://twitter.com", icon: Twitter },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
];

export function Footer() {
  return (
    <footer id="contact">
      <div className="cta-field px-5 py-20 sm:px-8 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.6fr] lg:items-end">
          <div>
            <p className="section-kicker mb-5">Start</p>
            <h2 className="text-balance max-w-4xl text-4xl font-semibold leading-tight text-paper sm:text-6xl">
              Bring us the product bet. We&apos;ll help make it shippable.
            </h2>
          </div>
          <div className="lg:justify-self-end">
            <a
              className="inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-accent px-6 text-sm font-bold text-ink transition duration-300 hover:bg-paper"
              href={`mailto:${brand.contact.email}`}
            >
              <Mail aria-hidden="true" size={18} />
              {brand.contact.email}
            </a>
          </div>
        </div>
      </div>

      <div className="bg-ink px-5 py-12 sm:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <a className="inline-flex items-center gap-3 font-semibold" href="#home">
              <span className="flex size-9 items-center justify-center rounded-[8px] border border-line bg-paper/5 text-accent">
                <Zap aria-hidden="true" size={18} />
              </span>
              <span className="text-xl font-bold text-paper">{brand.name}</span>
            </a>
            <p className="mt-5 max-w-md text-sm leading-7 text-muted">{brand.description}</p>
          </div>

          <div>
            <h2 className="text-sm font-bold text-paper">Navigation</h2>
            <div className="mt-4 grid gap-3">
              {brand.nav.map((item) => (
                <a
                  className="text-sm text-muted transition-colors hover:text-paper"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold text-paper">Contact</h2>
            <div className="mt-4 grid gap-3 text-sm text-muted">
              <a className="flex items-center gap-2 transition-colors hover:text-paper" href={`mailto:${brand.contact.email}`}>
                <Mail aria-hidden="true" className="text-accent" size={17} />
                {brand.contact.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="text-accent" size={17} />
                {brand.contact.location}
              </p>
            </div>
            <div className="mt-6 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-[8px] border border-line text-muted transition-colors hover:border-accent hover:text-paper"
                  href={href}
                  key={label}
                  rel="noreferrer"
                  target="_blank"
                >
                  <Icon aria-hidden="true" size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-line pt-6 text-sm text-muted">
          © 2026 {brand.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
