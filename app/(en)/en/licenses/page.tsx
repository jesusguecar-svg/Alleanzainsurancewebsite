import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { contentDates, formatContentDate } from "@/lib/config/content-dates";
import { companyFacts } from "@/lib/config/company";
import { officeAddressLines, phones } from "@/lib/config/contact";
import { acaAgentCertification, licensingStatement } from "@/lib/content/health";
import { defaultOgImage } from "@/lib/seo/schema";

const title = "Licenses | Alleanza Insurance Corp.";
const description =
  "Alleanza Insurance Corp. licensing: requests are assigned to appropriately licensed agents based on your state, product, and availability.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/licenses", languages: { "es-US": "/licencias", "en-US": "/en/licenses", "x-default": "/licencias" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en/licenses",
    siteName: "Alleanza Insurance Corp.",
    title,
    description,
    images: [defaultOgImage],
  },
};

export default function Page() {
  const states = companyFacts.licensedStates;

  return (
    <LegalDocument locale="en" title="Licenses" updated={formatContentDate(contentDates["/en/licenses"], "en")}>
      <p>
        <a href="/licencias" hrefLang="es" lang="es">Leer esta página en español</a>
      </p>
      <p>
        Alleanza Insurance Corp. operates as an independent insurance agency. The products presented on this site are
        explained and, when applicable, offered by a licensed insurance agent. Availability varies by state, product,
        and insurance company.
      </p>
      <p>{licensingStatement.en}</p>

      <h2>Office</h2>
      <p>{officeAddressLines.join(", ")}</p>

      <h2>Agents and states</h2>
      {states.verified ? (
        <p>
          Alleanza Insurance Corp. is licensed to operate, through authorized agents, in:{" "}
          {states.value.join(", ")}.
        </p>
      ) : (
        <p>
          A network of licensed agents serving clients across all 50 states. Not every agent is licensed in every state:
          each request is assigned to an agent licensed for your state and the product you need, and product
          availability varies by state, applicable licensing, and eligibility. To verify an agent’s license, call us at{" "}
          <a href={`tel:${phones[0].href}`}>{phones[0].label}</a> or check your state department of insurance public
          registry (in Texas, the Texas Department of Insurance).
        </p>
      )}

      <h2>Marketplace (ACA)</h2>
      <p>
        {acaAgentCertification.en} {licensingStatement.en}
      </p>

      <h2>Property &amp; Casualty</h2>
      <p>
        Property &amp; Casualty coverage is currently in development and will be subject to applicable licensing and
        availability requirements. We do not currently offer these coverages.
      </p>

      <h2>What this page is not</h2>
      <p>
        This page is not a quote, does not identify specific insurance companies, and does not state that any product is
        available to you. A licensed agent confirms eligibility and limitations before any application.
      </p>

      <h2>Contact</h2>
      <p>
        To verify credentials or report an issue:{" "}
        <a href="/en/contact">contact form</a> or{" "}
        <a href={`tel:${phones[0].href}`}>{phones[0].label}</a>.
      </p>
    </LegalDocument>
  );
}
