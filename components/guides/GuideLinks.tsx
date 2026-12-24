import { ArrowRight, ArrowUpRight, MessageCircle, Phone } from "lucide-react";
import { primaryPhone, whatsappUrl } from "@/lib/config/contact";
import { quoteCopy, quoteUrl } from "@/lib/config/quote";
import { formatGuideDate, guidePath, type Guide, type GuideLocale } from "@/lib/content/guides";
import { guideCopy } from "./copy";

export function GuideActions({ locale, index = false }: { locale: GuideLocale; index?: boolean }) {
  const copy = guideCopy[locale];
  const button = "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold";
  return (
    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <a href={index ? copy.headerCta.href : "#contacto"} data-cta="guide_agent" data-product-line="health" className={`${button} bg-cyan text-navy hover:underline`}>
        {copy.cta} <ArrowRight aria-hidden="true" size={16} />
      </a>
      <a href={whatsappUrl(copy.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#15803d] text-white hover:bg-[#166534]`}>
        <MessageCircle aria-hidden="true" size={16} /> {copy.whatsappCta}
        <span className="sr-only"> {copy.newTab}</span>
      </a>
    </div>
  );
}

/** Contact options right under the title: most readers leave before the first in-article CTA. */
export function GuideQuickContact({ locale }: { locale: GuideLocale }) {
  const copy = guideCopy[locale];
  const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 py-3 text-center text-sm font-semibold hover:underline";
  return (
    <aside data-cta-location="guide_top" aria-label={copy.quickContact} className="mt-6 rounded-lg bg-mist p-4 sm:p-5">
      <a href={quoteUrl("guide_top")} target="_blank" rel="noopener noreferrer" data-cta="guide_quote_online" data-product-line="health" className={`${button} w-full bg-cyan text-navy sm:w-auto sm:px-6`}>
        {quoteCopy[locale].label} <ArrowUpRight aria-hidden="true" size={16} /><span className="sr-only"> {quoteCopy[locale].newTab}</span>
      </a>
      <p className="mt-2 text-sm leading-relaxed text-navy/75">{quoteCopy[locale].note}</p>
      <p className="mt-5 font-semibold">{copy.quickContact}</p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3">
        <a href={whatsappUrl(copy.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#15803d] text-white`}>
          <MessageCircle aria-hidden="true" size={16} /> WhatsApp<span className="sr-only"> {copy.newTab}</span>
        </a>
        <a href={`tel:${primaryPhone.href}`} aria-label={`${copy.call} ${primaryPhone.label}`} className={`${button} border border-navy/25 bg-white text-navy`}>
          <Phone aria-hidden="true" size={16} /> {copy.call}<span className="hidden sm:inline">{primaryPhone.label}</span>
        </a>
        <a href="#contacto" data-cta="guide_top_callback" data-product-line="health" className={`${button} col-span-2 border border-navy/25 bg-white text-navy`}>
          {copy.callback} <ArrowRight aria-hidden="true" size={16} />
        </a>
      </div>
    </aside>
  );
}

function category(id: string, locale: GuideLocale) {
  const en = locale === "en";
  if (id.endsWith("-faq")) return en ? "Texas FAQ" : "Preguntas de Texas";
  if (id.startsWith("texas-")) return "Texas";
  if (id.includes("-county-")) return en ? "DFW county" : "Condado de DFW";
  return en ? "DFW city" : "Ciudad de DFW";
}

type CardsProps = { items: readonly Guide[]; locale: GuideLocale; placement: "index" | "health" | "related" };

export function GuideCards({ items, locale, placement }: CardsProps) {
  const Heading = placement === "index" ? "h2" : "h3";
  return (
    <ul className={`mt-6 grid gap-4 sm:grid-cols-2 ${placement === "related" ? "" : "lg:grid-cols-3"}`}>
      {items.map((guide) => (
        <li key={guide.id}>
          <a href={guidePath(guide, locale)} className="group flex h-full flex-col rounded-lg border border-mist bg-white p-5 text-navy transition-colors hover:border-cyan">
            <div className="flex items-center justify-between gap-3 text-sm font-medium">
              <span className="border-l-4 border-aqua pl-2">{category(guide.id, locale)}</span>
              <ArrowRight size={18} aria-hidden="true" />
            </div>
            <Heading className="!mt-4 text-lg font-semibold leading-snug tracking-tight decoration-cyan underline-offset-4 group-hover:underline">
              {placement === "health" ? guide[locale].title : guide[locale].h1}
            </Heading>
            {placement !== "health" && <p className="mt-2 text-sm leading-relaxed text-navy/80">{guide[locale].description}</p>}
            <p className="!mt-auto pt-5 text-xs text-navy/70">
              {guideCopy[locale].updated} <time dateTime={guide.updatedDate}>{formatGuideDate(guide.updatedDate, locale)}</time>
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
