import { academyUrl } from "@/lib/config/contact";
import type { ProductLine } from "@/lib/analytics";

export type GalleryItem = { label: string; kicker: string; description: string; cta: string; href: string; src: string; secondarySrc?: string; kind?: "video";
  /** First frame of the video, shown until it plays. Videos are 960 px H.264 copies in media/web (originals kept beside them). */
  poster?: string; position?: string; external?: boolean; track?: { cta: string; line: ProductLine } };

export const portalGallery: GalleryItem[] = [
  { label: "Salud", kicker: "Decide con claridad", description: "Compara opciones ACA, privadas y complementarias con orientación en español.", cta: "Explorar mis opciones", href: "/health", src: "/cinematic/gallery/media/web/salud.mp4", poster: "/cinematic/gallery/media/web/salud-poster.webp", kind: "video", position: "50% 38%" , track: { cta: "home_health", line: "health" } },
  { label: "Vida", kicker: "Familia", description: "Conoce opciones de seguro de vida temporal, permanente y gastos finales.", cta: "Conocer opciones de vida", href: "/life", src: "/media/spokes/life-hero.mp4", poster: "/media/spokes/life-hero.jpg", kind: "video", position: "50% 30%" , track: { cta: "home_life", line: "life" } },
  { label: "Academia", kicker: "Formación", description: "Capacitación, herramientas y acompañamiento para agentes.", cta: "Aprender ahora", href: academyUrl, src: "/cinematic/gallery/media/web/academia.mp4", poster: "/cinematic/gallery/media/web/academia-poster.webp", kind: "video", external: true, track: { cta: "home_academy", line: "academy" } },
  { label: "Trabajo", kicker: "Oportunidad", description: "Oportunidades profesionales para crecer con propósito.", cta: "Trabaja con nosotros", href: "/work", src: "/media/spokes/work-hero.mp4", poster: "/media/spokes/work-hero.jpg", kind: "video", position: "50% 25%" , track: { cta: "home_work", line: "work" } },
  { label: "Empresas", kicker: "Beneficios", description: "Explora alternativas de beneficios complementarios para tu equipo.", cta: "Explorar beneficios", href: "/employers", src: "/media/spokes/employers-hero.mp4", poster: "/media/spokes/employers-hero.jpg", kind: "video", position: "50% 25%" , track: { cta: "home_employers", line: "employer" } },
];

/** Agency description shown in the footer and the home directory. */
export const agencySummary =
  "Alleanza Insurance Corp. orienta a familias para entender, comparar y acceder a opciones de seguro de salud, vida y protección complementaria. Las pólizas las emiten las compañías aseguradoras correspondientes; su disponibilidad varía según el estado y la compañía.";
