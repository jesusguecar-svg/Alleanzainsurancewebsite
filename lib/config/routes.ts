import { academyUrl } from "./contact";

/**
 * The portal's spokes. `/` is the hub; each entry below is a destination card
 * on it and a route in the app.
 */
export type PortalRoute = {
  id: "health" | "life" | "property-casualty" | "academy" | "work" | "employers";
  href: string;
  /** Short label for navigation. */
  label: string;
  /** Card title on the portal hub. */
  title: string;
  /** One-line promise shown on the card. */
  description: string;
  /** True when the destination leaves the site. */
  external?: boolean;
  /** False while the route is still a branded shell rather than a full page. */
  complete: boolean;
  /** Reserved for future lines, excluded from navigation and the sitemap. */
  comingSoon?: boolean;
};

export const portalRoutes: PortalRoute[] = [
  {
    id: "health",
    href: "/health",
    label: "Salud",
    title: "Salud",
    description: "Seguros de salud, ACA y protección complementaria.",
    complete: true,
  },
  {
    id: "life",
    href: "/life",
    label: "Vida",
    title: "Vida",
    description: "Protección financiera para tu familia.",
    complete: true,
  },
  {
    id: "academy",
    href: "/academy",
    label: "Academia",
    title: "Academia",
    description: "Formación y recursos para crecer.",
    external: false,
    complete: true,
  },
  {
    id: "work",
    href: "/work",
    label: "Trabajo",
    title: "Trabajo",
    description: "Una carrera con acompañamiento y oportunidad.",
    complete: true,
  },
  {
    id: "employers",
    href: "/employers",
    label: "Empresas",
    title: "Empresas",
    description: "Beneficios complementarios para proteger a tu equipo.",
    complete: true,
  },
];

export const academyExternalUrl = academyUrl;

/** Corporate pages that keep the legacy site's Contacto and Nosotros destinations. */
export const companyRoutes = [
  { href: "/nosotros", hrefEn: "/en/about", label: "Nosotros", labelEn: "About us" },
  { href: "/contacto", hrefEn: "/en/contact", label: "Contacto", labelEn: "Contact" },
] as const;

export const legalRoutes = [
  { href: "/privacidad", hrefEn: "/en/privacy", label: "Privacidad", labelEn: "Privacy" },
  { href: "/terminos", hrefEn: "/en/terms", label: "Términos", labelEn: "Terms" },
  { href: "/licencias", hrefEn: "/en/licenses", label: "Licencias", labelEn: "Licenses" },
] as const;

/** Lines and destinations that are live today: navigation, footers, sitemap and forms use these. */
export const activePortalRoutes = portalRoutes.filter((route) => !route.comingSoon);

/** Navigation shown in the header on every route except the health landing. */
export const portalNavLinks = activePortalRoutes.map(({ href, label }) => ({ href, label }));

const englishRouteLabels: Record<string, string> = { health: "Health", life: "Life", "property-casualty": "Property", academy: "Academy", work: "Careers", employers: "Employers" };

/** The same navigation for English legal pages. Only the health page has an English route. */
export const englishPortalNavLinks = activePortalRoutes.map(({ id, href }) => ({ href: id === "health" ? "/en/health" : href, label: englishRouteLabels[id] }));
