import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { EnglishSiteFooter } from "@/components/layout/EnglishSiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ContactSection } from "@/components/sections/ContactSection";
import { englishPortalNavLinks } from "@/lib/config/routes";
import { defaultOgImage, organizationSchema } from "@/lib/seo/schema";

const title = "Contact Us | Alleanza Insurance Corp.";
const description =
  "Reach Alleanza Insurance Corp.: Carrollton, Texas office, phone and WhatsApp lines, office hours, and a form to connect with a licensed insurance agent.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/en/contact", languages: { "es-US": "/contacto", "en-US": "/en/contact", "x-default": "/contacto" } },
  openGraph: { type: "website", locale: "en_US", url: "/en/contact", siteName: "Alleanza Insurance Corp.", title, description, images: [defaultOgImage] },
};

export default function Page() {
  return (
    <main className="bg-white text-navy" lang="en">
      <JsonLd data={organizationSchema()} />
      <SiteHeader locale="en" links={englishPortalNavLinks} cta={{ href: "#contacto", label: "Talk to an advisor" }} />
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-36 md:pb-14 md:pt-44">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-cyan">Alleanza Insurance</p>
          <LanguageSwitch
            locale="en"
            spanishHref="/contacto"
            englishHref="/en/contact"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[.14em] text-navy/65 [&_a[aria-current='page']]:text-navy [&_a]:underline-offset-4 [&_a:hover]:underline"
          />
        </div>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight md:text-6xl">Contact</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy/70 md:text-lg">
          Write to us, call us, or visit our office. A licensed insurance agent can help you understand your health,
          life, and supplemental protection options.
        </p>
      </section>
      <ContactSection locale="en" />
      <EnglishSiteFooter />
    </main>
  );
}
