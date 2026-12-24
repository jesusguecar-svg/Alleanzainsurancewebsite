import Image from "next/image";
import { Fragment } from "react";
import { agents } from "@/lib/content/agents";
import { GuideActions, GuideCards, GuideQuickContact } from "./GuideLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbLabel, formatGuideDate, getParentGuide, guideIndexPath, guidePath, guides, type Guide, type GuideBlock, type GuideLocale } from "@/lib/content/guides";
import { shownRelatedOf } from "@/lib/content/guides/validate";
import { guideArticleSchema, guideBreadcrumbSchema } from "@/lib/seo/guides";
import { guideCopy } from "./copy";
import { GuideContactForm } from "./GuideContactForm";
import { GuideShell } from "./GuideShell";
import { ExternalLink, InlineText } from "./InlineText";

const heading = "mt-12 scroll-mt-32 font-display text-2xl font-semibold tracking-tight";
const body = "leading-7 text-navy/90";

function Block({ block, locale }: { block: GuideBlock; locale: GuideLocale }) {
  switch (block.type) {
    case "paragraph":
      return <p className={`mt-4 ${body}`}><InlineText locale={locale} text={block.text} /></p>;
    case "list": {
      const items = block.items.map((item, index) => <li key={index}><InlineText locale={locale} text={item} /></li>);
      return block.ordered
        ? <ol className={`mt-4 list-decimal space-y-2 pl-6 ${body}`}>{items}</ol>
        : <ul className={`mt-4 list-disc space-y-2 pl-6 ${body}`}>{items}</ul>;
    }
    case "table": {
      const { caption, columns, rows } = block.table;
      return (
        <div tabIndex={0} role="region" aria-label={caption} className="mt-5 overflow-x-auto rounded-lg border border-mist">
          <table className="w-full min-w-[30rem] border-collapse text-left tabular-nums text-sm md:text-base">
            <caption className="p-4 text-left text-sm font-semibold text-navy/75"><InlineText locale={locale} text={caption} /></caption>
            <thead>
              <tr className="border-b border-navy/15 bg-mist">
                {columns.map((column, index) => <th key={index} scope="col" className="p-3 align-bottom font-semibold"><InlineText locale={locale} text={column} /></th>)}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="border-b border-mist last:border-0">
                  {row.map((cell, cellIndex) => cellIndex === 0
                    ? <th key={cellIndex} scope="row" className="p-3 align-top font-semibold"><InlineText locale={locale} text={cell} /></th>
                    : <td key={cellIndex} className="p-3 align-top text-navy/75"><InlineText locale={locale} text={cell} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "qa":
      return (
        <div className="mt-6 border-t border-mist pt-6">
          <h3 className="font-display text-xl font-semibold tracking-tight"><InlineText locale={locale} text={block.question} /></h3>
          <p className={`mt-2 ${body}`}><InlineText locale={locale} text={block.answer} /></p>
        </div>
      );
  }
}

const reviewerNames = new Intl.Collator("es", { sensitivity: "base" });

export function GuidePage({ guide, locale }: { guide: Guide; locale: GuideLocale }) {
  const copy = guideCopy[locale];
  const content = guide[locale];
  const related = shownRelatedOf(guide, guides);
  const parent = getParentGuide(guide);
  const reviewer = agents.find(({ fullName }) => reviewerNames.compare(fullName, guide.reviewer) === 0);
  const byline = `${guide.reviewedDate ? copy.reviewedBy : copy.reviewPending} ${guide.reviewer}, ${copy.licensedAgent}`;
  const contentsLabel = locale === "en" ? "In this guide" : "En esta guía";
  const contents = (
    <nav aria-label={contentsLabel} className="text-sm leading-snug">
      <ul className="divide-y divide-mist [&_a]:block [&_a]:py-3 [&_a:hover]:underline [&_a]:decoration-cyan [&_a]:underline-offset-4">
        <li><a href="#facts">{copy.keyFacts}</a></li>
        {content.sections.map(({ heading }, index) => (
          <li key={heading}><a href={`#section-${index + 1}`}>{heading}</a></li>
        ))}
        <li><a href="#sources">{copy.sources}</a></li>
        {related.length > 0 && <li><a href="#related">{copy.related}</a></li>}
      </ul>
    </nav>
  );

  return (
    <GuideShell
      locale={locale}
      spanishHref={guidePath(guide, "es")}
      englishHref={guidePath(guide, "en")}
      afterArticle={<GuideContactForm locale={locale} />}
    >
      <JsonLd data={guideArticleSchema(guide, locale)} />
      <JsonLd data={guideBreadcrumbSchema(guide, locale)} />
      <article data-cta-location="guide" className="lg:grid lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-12 xl:gap-16">
        <div className="mx-auto w-full min-w-0 max-w-3xl">
          <nav aria-label={copy.breadcrumb} className="text-sm text-navy/65">
            <ol className="flex flex-wrap gap-x-2 gap-y-1">
              <li><a className="hover:underline" href={copy.health.href}>{copy.health.label}</a> <span aria-hidden="true">/</span></li>
              <li><a className="hover:underline" href={guideIndexPath[locale]}>{copy.index.label}</a> <span aria-hidden="true">/</span></li>
              {parent && <li><a className="hover:underline" href={guidePath(parent, locale)}>{breadcrumbLabel(parent, locale)}</a> <span aria-hidden="true">/</span></li>}
              <li aria-current="page">{breadcrumbLabel(guide, locale)}</li>
            </ol>
          </nav>
          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-5xl">{content.h1}</h1>
          <div className="mt-6 flex items-center gap-4 border-y border-mist py-4 text-sm leading-relaxed">
            {reviewer && <Image src={reviewer.image} alt="" width={56} height={56} className="size-14 shrink-0 rounded-full bg-mist object-cover object-top" />}
            <div>
              {reviewer ? (
                <a className="font-semibold underline decoration-cyan underline-offset-4" href={`${locale === "es" ? "/agentes" : "/en/agents"}/${reviewer.slug}`}>{byline}</a>
              ) : <p>{byline}</p>}
              <p className="text-navy/70">{copy.updated} <time dateTime={guide.updatedDate}>{formatGuideDate(guide.updatedDate, locale)}</time></p>
            </div>
          </div>
          <GuideQuickContact locale={locale} />
          <details className="mt-5 rounded-lg border border-mist px-4 lg:hidden">
            <summary className="cursor-pointer py-3 font-semibold">{contentsLabel}</summary>
            {contents}
          </details>
          <p className="mt-7 text-lg leading-relaxed">{content.summary}</p>

          <h2 id="facts" className={heading}>{copy.keyFacts}</h2>
          <dl className="mt-5 grid gap-px overflow-hidden rounded-lg border border-mist border-t-4 border-t-cyan bg-mist sm:grid-cols-2">
            {content.keyFacts.map((fact) => (
              <div key={fact.label} className="bg-white p-4 sm:last:odd:col-span-2">
                <dt className="text-sm font-medium text-navy/75">{fact.label}</dt>
                <dd className="mt-1 font-semibold tabular-nums">{fact.value}</dd>
              </div>
            ))}
          </dl>

          {content.sections.map((section, index) => (
            <Fragment key={section.heading}>
              <section>
                <h2 id={`section-${index + 1}`} className={heading}>{section.heading}</h2>
                {section.blocks.map((block, i) => <Block key={i} block={block} locale={locale} />)}
              </section>
              {index === 1 && content.sections.length >= 3 && (
                <aside className="mt-10 rounded-lg bg-mist p-5 sm:p-6">
                  <h2 className="text-xl font-semibold">{locale === "en" ? "Comparing plans in your ZIP code?" : "¿Comparas planes en tu código postal?"}</h2>
                  <p className="mt-2 leading-relaxed">
                    {locale === "en"
                      ? "An agent can help you check which plans are available, whether your doctors are in network and how each plan covers your prescriptions."
                      : "Un agente puede ayudarte a verificar qué planes están disponibles, si tus médicos están en la red y cómo cubre cada plan tus medicamentos recetados."}
                  </p>
                  <GuideActions locale={locale} />
                </aside>
              )}
            </Fragment>
          ))}

          <h2 id="sources" className={heading}>{copy.sources}</h2>
          <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-navy/75">
            {content.sources.map((source) => (
              <li key={source.url}>
                <ExternalLink href={source.url} locale={locale}>{source.label}</ExternalLink>. {copy.accessed} <time dateTime={source.accessed}>{formatGuideDate(source.accessed, locale)}</time>.
              </li>
            ))}
          </ol>

          {related.length > 0 && (
            <>
              <h2 id="related" className={heading}>{copy.related}</h2>
              <GuideCards items={related} locale={locale} placement="related" />
            </>
          )}

          <div className="mt-12 space-y-2 border-t border-navy/15 pt-6 text-xs leading-relaxed text-navy/65">
            <p>{copy.disclaimer}</p>
            <p>{copy.notGovernment}</p>
          </div>

          <GuideActions locale={locale} />
        </div>
        <div className="sticky top-32 hidden max-h-[calc(100dvh-10rem)] self-start overflow-y-auto border-t-4 border-cyan pr-2 pt-4 lg:block">
          <p className="font-semibold">{contentsLabel}</p>
          {contents}
        </div>
      </article>
    </GuideShell>
  );
}
