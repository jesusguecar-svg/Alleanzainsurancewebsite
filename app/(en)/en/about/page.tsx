import type { Metadata } from "next";
import { LegalDocument } from "@/components/LegalDocument";
import { JsonLd } from "@/components/seo/JsonLd";
import { defaultOgImage, organizationSchema } from "@/lib/seo/schema";
import { officeAddressLines, officeHoursEn, phones } from "@/lib/config/contact";
import { activePortalRoutes } from "@/lib/config/routes";

const title = "About Us | Alleanza Insurance Corp.";
const description =
  "Independent insurance agency in Carrollton, Texas, guiding individuals, families, and employers across health, ACA, life, and voluntary benefits.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/about", languages: { "es-US": "/nosotros", "en-US": "/en/about", "x-default": "/nosotros" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/about", siteName: "Alleanza Insurance Corp.", title, description, images: [defaultOgImage] },
};

const lineCopyEn: Record<string, { href: string; title: string; description: string }> = {
  health: { href: "/en/health", title: "Health", description: "Health insurance, ACA Marketplace, and supplemental protection." },
  life: { href: "/life", title: "Life", description: "Term, permanent, and final expense life insurance options." },
  work: { href: "/work", title: "Careers", description: "A career path with training, guidance, and opportunity." },
  employers: { href: "/employers", title: "Employers", description: "Voluntary supplemental benefits to help protect your workforce." },
};

/*
 * Only facts the site already publishes elsewhere (agency type, office, hours,
 * phones, product lines). Mission, history, team size and licensed territory
 * belong in lib/config/company.ts and stay off this page until verified.
 */
export default function Page() {
  const lines = activePortalRoutes.filter((route) => !route.external);

  return (
    <LegalDocument locale="en" title="About us">
      <JsonLd data={organizationSchema()} />
      <p>
        <a href="/nosotros" hrefLang="es" lang="es">Leer esta página en español</a>
      </p>
      <p>
        Alleanza Insurance Corp. is an independent insurance agency. We help you understand, compare, and access
        insurance options in English and Spanish, and a licensed insurance agent confirms eligibility and details before
        you apply for coverage. Policies are issued by the applicable insurance companies; availability varies by state,
        product, and carrier.
      </p>

      <h2>How we can help</h2>
      <ul>
        {lines.map((route) => {
          const item = lineCopyEn[route.id] ?? { href: route.href, title: route.title, description: route.description };
          return (
            <li key={route.id}>
              <a href={item.href}>{item.title}</a>: {item.description}
            </li>
          );
        })}
      </ul>

      <h2>Our team</h2>
      <p>
        Meet our <a href="/en/agents">agents</a>, their office location, and languages. For licensing details, visit our{" "}
        <a href="/en/licenses">licenses page</a>. If you want to grow as an agent, explore our{" "}
        <a href="/work">career opportunity</a>.
      </p>

      <h2>Office</h2>
      <address className="not-italic">
        {officeAddressLines.map((line) => <span key={line} className="block">{line}</span>)}
      </address>
      <ul>
        {officeHoursEn.map((entry) => <li key={entry.days}>{entry.days}: {entry.hours}</li>)}
      </ul>

      <h2>Let’s talk</h2>
      <p>
        Call us at <a href={`tel:${phones[0].href}`}>{phones[0].label}</a> or use our{" "}
        <a href="/en/contact">contact form</a>.
      </p>
    </LegalDocument>
  );
}
