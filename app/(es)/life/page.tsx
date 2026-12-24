import type { Metadata } from "next";
import LifeLanding from "@/components/LifeLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import { resolveMedia } from "@/lib/media";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const lifeTitle = "Seguro de vida en español | Alleanza Insurance Corp.";
const lifeDescription =
  "Seguro de vida temporal, permanente y gastos finales explicados en español: beneficiarios, vigencia y puntos clave con un agente con licencia.";

export const metadata: Metadata = {
  title: lifeTitle,
  description: lifeDescription,
  keywords: [
    "seguro de vida",
    "seguro de vida temporal",
    "seguro de vida permanente",
    "gastos finales",
    "seguro de vida en español",
    "beneficiario",
    "seguro de vida Texas",
  ],
  alternates: { canonical: "/life" },
  openGraph: {
    type: "website",
    locale: "es_US",
    url: "/life",
    siteName: "Alleanza Insurance Corp.",
    title: "El seguro de vida no debería ser un misterio. Nosotros te lo explicamos.",
    description:
      "Temporal, permanente y gastos finales, explicados en español, con un agente de seguros con licencia.",
  },
};

export default function Page() {
  const media = {
    hero: resolveMedia("life-hero"),
    concepts: resolveMedia("life-concepts"),
    process: resolveMedia("life-process"),
  };

  return (
    <>
      <JsonLd data={webPageSchema({ path: "/life", name: lifeTitle, description: lifeDescription, locale: "es" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Vida", path: "/life" }])} />
      <LifeLanding media={media} />
    </>
  );
}
