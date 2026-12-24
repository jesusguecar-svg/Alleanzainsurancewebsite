import { GuideActions, GuideCards } from "./GuideLinks";
import { guideIndexPath, guides, type GuideLocale } from "@/lib/content/guides";
import { guideCopy } from "./copy";

/** The "Guides" block on /health and /en/health. Hidden until a guide is published. */
export function HealthGuides({ locale }: { locale: GuideLocale }) {
  if (!guides.length) return null;
  const copy = guideCopy[locale];
  return (
    <section id="guias" aria-labelledby="guides-heading" data-cta-location="health_guides" className="bg-white px-6 py-16 text-navy md:px-[6vw] md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="guides-heading" className="!font-display !text-3xl !font-bold !tracking-tight">{copy.block.heading}</h2>
          <a className="text-sm font-semibold !underline !decoration-cyan decoration-2 underline-offset-4" href={guideIndexPath[locale]}>{copy.block.all}</a>
        </div>
        <GuideCards items={guides} locale={locale} placement="health" />
        <GuideActions locale={locale} />
      </div>
    </section>
  );
}
