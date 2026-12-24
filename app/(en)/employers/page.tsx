import type { Metadata } from "next";
import EmployerLanding from "@/components/EmployerLanding";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schema";

const employersTitle = "Supplemental Employee Benefits | Alleanza Insurance";
const employersDescription =
  "Explore voluntary supplemental employee benefits with clear, licensed guidance and hands-on enrollment support from Alleanza Insurance Corp.";

export const metadata: Metadata = {
  title: employersTitle,
  description: employersDescription,
  keywords: [
    "supplemental insurance for employees",
    "voluntary employee benefits",
    "employer supplemental benefits",
    "worksite benefits",
    "employee benefits enrollment",
  ],
  alternates: { canonical: "/employers" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/employers",
    siteName: "Alleanza Insurance Corp.",
    title: "Benefits that help your people feel protected",
    description:
      "A practical path to voluntary supplemental benefits, with enrollment support for your organization and your employees.",
  },
};

export default function Page() {
  return (
    <>
      <JsonLd data={webPageSchema({ path: "/employers", name: employersTitle, description: employersDescription, locale: "en" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Employers", path: "/employers" }])} />
      <EmployerLanding />
    </>
  );
}
