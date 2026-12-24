import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { contentDates, formatContentDate } from "@/lib/config/content-dates";
import { officeAddressLines, phones } from "@/lib/config/contact";
import { defaultOgImage } from "@/lib/seo/schema";

const title = "Terms of Use | Alleanza Insurance Corp.";
const description =
  "Terms of use for the Alleanza Insurance Corp. website. Site information is general and does not constitute a quote, insurance policy, or personalized advice.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/terms", languages: { "es-US": "/terminos", "en-US": "/en/terms", "x-default": "/terminos" } },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/en/terms",
    siteName: "Alleanza Insurance Corp.",
    title,
    description,
    images: [defaultOgImage],
  },
};

export default function Page() {
  return (
    <LegalDocument locale="en" title="Terms of Use" updated={formatContentDate(contentDates["/en/terms"], "en")}>
      <p>
        <a href="/terminos" hrefLang="es" lang="es">Leer estos términos en español</a>
      </p>
      <p>
        By using this site, you agree to these terms. If you do not agree, do not use the site. This site is for
        general informational purposes: it does not issue a policy, does not guarantee coverage, and does not replace a
        conversation with a licensed insurance agent.
      </p>

      <h2>Who operates the site</h2>
      <p>
        This site is operated by Alleanza Insurance Corp., with an office at {officeAddressLines.join(", ")}. Phone:{" "}
        <a href={`tel:${phones[0].href}`}>{phones[0].label}</a>.
      </p>

      <h2>Information, not a binding offer</h2>
      <p>
        Descriptions, examples, and coverage categories on this site are general. Availability, pricing, eligibility
        requirements, exclusions, and benefits depend on the product, the state, and the insurance company. If a policy
        is issued, that policy is the governing document. Submitting a form does not create an insurance application or
        a client relationship.
      </p>

      <h2>Licensing and territory</h2>
      <p>
        Alleanza Insurance Corp. guides you and helps facilitate access to products issued by insurance companies.
        Products are offered only where the agency and the agent assisting you hold applicable licenses, and only where
        the product is available. Visit our <a href="/en/licenses">licenses page</a> and confirm details with a licensed
        agent before making a decision.
      </p>

      <h2>Permitted use</h2>
      <ul>
        <li>You may browse the site to learn about coverage options and contact us.</li>
        <li>You may not copy our brand, content, or materials for commercial purposes without permission.</li>
        <li>You may not use the site to submit false information, interfere with its operation, or scrape data in an abusive automated manner.</li>
      </ul>

      <h2>External links</h2>
      <p>
        This site may link to third-party resources, including Alleanza Academy. Those sites have their own terms.
        Alleanza does not control their content or privacy practices.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        This site is provided “as is.” To the extent permitted by Texas law, Alleanza Insurance Corp. is not liable for
        indirect damages, data loss, or interruptions arising from use of the site. This limitation does not affect
        non-waivable rights or claims related to an issued insurance policy.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Texas, without prejudice to consumer protection laws that
        apply where you reside.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms: <a href="/en/contact">contact form</a> or{" "}
        <a href={`tel:${phones[0].href}`}>{phones[0].label}</a>.
      </p>
    </LegalDocument>
  );
}
