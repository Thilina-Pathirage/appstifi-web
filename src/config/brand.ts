export const brand = {
  name: "Appstifi",
  tagline: "Build. Ship. Elevate.",
  description:
    "Appstifi designs and engineers web, mobile, cloud, and AI products for teams that need sharper software shipped with momentum.",
  nav: [
    { label: "Home", href: "#home" },
    { label: "Studio", href: "#about" },
    { label: "Mission", href: "#mission" },
    { label: "Vision", href: "#vision" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  contact: {
    email: "hello@appstifi.com",
    location: "Sri Lanka, serving global teams",
  },
  colors: {
    accent: "#48F5C4",
    ink: "#07100E",
    surface: "#0E1816",
    paper: "#F4FFF8",
    muted: "#90A59D",
  },
} as const;

export type NavLink = (typeof brand.nav)[number];
