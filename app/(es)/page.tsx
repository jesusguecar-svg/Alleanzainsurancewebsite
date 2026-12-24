import type { Metadata } from "next";
import { HomeDirectory } from "@/components/home/HomeDirectory";
import PortalHub from "@/components/PortalHub";
import { JsonLd } from "@/components/seo/JsonLd";
import { defaultOgImage, organizationSchema, websiteSchema } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Alleanza Insurance Corp. | Salud, vida, academia y carrera",
  description:
    "Seguros en español e inglés desde Carrollton, TX: salud y Obamacare (ACA), vida, beneficios para empresas y carrera con agentes licenciados.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_US",
    url: "/",
    siteName: "Alleanza Insurance Corp.",
    title: "Alleanza Insurance Corp. | Compara opciones con claridad",
    description:
      "Orientación clara en español en salud, vida, academia y carrera.",
    images: [defaultOgImage],
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <PortalHub><HomeDirectory /></PortalHub>
    </>
  );
}
