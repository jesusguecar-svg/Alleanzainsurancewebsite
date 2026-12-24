import type { Metadata } from "next";
import WorkPage from "@/components/WorkPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { companyFacts } from "@/lib/config/company";
import { breadcrumbSchema, defaultOgImage, webPageSchema } from "@/lib/seo/schema";

const careerTitle = "Trabaja con nosotros | Carrera en seguros | Alleanza";
const careerDescription = companyFacts.carrierRelationships.verified
  ? "Carrera como agente de seguros acompañando a familias hispanas: respaldo del equipo, herramientas y formación continua con Alleanza Academy."
  : "Carrera como agente de seguros acompañando a familias hispanas: respaldo del equipo, herramientas y formación continua con Alleanza Academy.";

export const metadata: Metadata = {
  title: careerTitle,
  description: careerDescription,
  alternates: { canonical: "/work" },
  openGraph: {
    type: "website",
    locale: "es_US",
    url: "/work",
    siteName: "Alleanza Insurance Corp.",
    title: "Construye una carrera ayudando a familias",
    description:
      "Una carrera en seguros con acompañamiento, formación y oportunidad de crecimiento.",
    images: [defaultOgImage],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/work", name: careerTitle, description: careerDescription, locale: "es" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Inicio", path: "/" }, { name: "Trabajo", path: "/work" }])} />
      <WorkPage />
    </>
  );
}
