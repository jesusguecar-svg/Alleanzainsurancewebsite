import { GuideActions, GuideCards } from "./GuideLinks";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { guideIndexPath, guides, type GuideLocale } from "@/lib/content/guides";
import { guideIndexBreadcrumbSchema, guideIndexCollectionSchema } from "@/lib/seo/guides";
import { guideCopy } from "./copy";
import { GuideShell } from "./GuideShell";

export function GuidesIndex({ locale }: { locale: GuideLocale }) {
  // No published guides yet: there is nothing to show, so the page does not exist.
  if (!guides.length) notFound();
  const copy = guideCopy[locale];
  return (
    <GuideShell locale={locale} spanishHref={guideIndexPath.es} englishHref={guideIndexPath.en}>
      <JsonLd data={guideIndexCollectionSchema(locale, guides)} />
      <JsonLd data={guideIndexBreadcrumbSchema(locale)} />
      <p className="border-l-4 border-aqua pl-3 text-sm font-semibold tracking-wide">{copy.index.eyebrow}</p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold tracking-tight md:text-5xl">{copy.index.h1}</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed">{copy.index.description}</p>
      <GuideActions locale={locale} index />
      <GuideCards items={guides} locale={locale} placement="index" />
      <div className="mt-12 space-y-2 border-t border-navy/15 pt-6 text-xs leading-relaxed text-navy/65">
        <p>{copy.privateAgency}</p>
        <p>{copy.disclaimer}</p>
        <p>{copy.notGovernment}</p>
      </div>
    </GuideShell>
  );
}
