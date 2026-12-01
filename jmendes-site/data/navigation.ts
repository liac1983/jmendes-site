// data/navigation.ts
export const navigation = [
  { label: "home", href: "" },
  { label: "about", href: "/sobre" },
  { label: "process", href: "/processo" },
  { label: "portfolio", href: "/projetos-destaque" },
  { label: "works", href: "/portfolio" },
  { label: "services", href: "/servicos" },
  // Materiais escondido até haver catálogo no Sanity (ver app/[locale]/materiais/layout.tsx).
  // { label: "materials", href: "/materiais" },
  { label: "catalogos", href: "/catalogos" },
  { label: "renders", href: "/renders" },
  { label: "contact", href: "/contacto" },
];

export const locales = ["pt", "en", "fr", "es"] as const;
export type AppLocale = (typeof locales)[number];
