import type { FormType, ProductLine } from "@/lib/analytics";
import { whatsappUrl } from "@/lib/config/contact";

/**
 * Shared content contract for the editorial landings that follow the /health rhythm:
 * /life, /academy, /work and /employers. Content is plain serializable data, so a server page can
 * pass it to client components.
 *
 * `Value` is the union of explorer choices on a page. It ties every CTA to a real form option:
 * a `serviceValue` that is not in the page's union does not compile.
 */

export type SpokeId = "life" | "academy" | "work" | "employers";
export type SpokeLocale = "es" | "en";

/** Form value for "I need guidance", available on every page and used as the default. */
export type GuidanceValue = "guidance";

export interface SpokeMeta {
  path: `/${string}`;
  /** 60 characters or fewer. */
  title: string;
  /** 155 characters or fewer. */
  description: string;
  keywords: readonly string[];
  openGraph: { title: string; description: string };
  /**
   * Name and description for JSON-LD (`webPageSchema`, `breadcrumbSchema`). Use these, not `title`:
   * `scripts/validate-migration.mjs` rejects third-party agency and carrier names in structured data.
   */
  schema: { name: string; description: string; breadcrumb: string };
}

export interface SpokeNavLink {
  label: string;
  href: string;
}

interface SpokeCtaBase {
  label: string;
  variant: "primary" | "secondary" | "text";
  /** `data-cta` analytics id. */
  cta: string;
}

/** Same-site path or `#anchor`; set `external` to open in a new tab with `rel="noopener noreferrer"`. */
export interface SpokeLinkCta extends SpokeCtaBase {
  kind: "link";
  href: string;
  external?: boolean;
}

/** Resolve the href with `spokeWhatsappUrl(page.whatsapp, topic)`. */
export interface SpokeWhatsappCta extends SpokeCtaBase {
  kind: "whatsapp";
  topic?: string;
}

export type SpokeCta = SpokeLinkCta | SpokeWhatsappCta;

export interface SpokeWhatsapp {
  /** Prefilled message when no topic is chosen. */
  defaultMessage: string;
  /** Prefilled message with a `{topic}` placeholder. */
  topicMessage: string;
}

export interface SpokeSectionHeading {
  /** Element id, without `#`. */
  id: string;
  heading: string;
  lead?: string;
}

export interface SpokeHero {
  headline: string;
  lead: string;
  ctas: readonly SpokeCta[];
  trust: readonly [string, string, string];
  disclaimer: string;
}

export interface SpokeExplorerOption<Value extends string> {
  id: Value;
  title: string;
  description: string;
  fits: string;
  know: readonly [string, string, string];
  /** Fills `{topic}` in the WhatsApp message. */
  whatsappTopic: string;
  /** Preselects this option in the contact form. */
  serviceValue: Value;
  /** Id of the matching offering row, without `#`. */
  anchorId: string;
  /** Overrides the explorer's `primaryLabel`. */
  ctaLabel?: string;
}

export interface SpokeExplorer<Value extends string> extends SpokeSectionHeading {
  /** Screen-reader legend for the radio group. */
  legend: string;
  fitsLabel: string;
  knowLabel: string;
  primaryLabel: string;
  whatsappLabel: string;
  detailLabel: string;
  options: readonly SpokeExplorerOption<Value>[];
  footnote: string;
}

export interface SpokeOffering<Value extends string> {
  id: string;
  /** Element id of the row, without `#`. */
  anchorId: string;
  title: string;
  description: string;
  details: readonly string[];
  note?: string;
  /** When present, the row's CTA leads to the form with this option preselected. */
  serviceValue?: Value;
  /** Extra link shown on the row. */
  link?: SpokeLinkCta;
}

export interface SpokeOfferings<Value extends string> extends SpokeSectionHeading {
  rowCtaLabel: string;
  items: readonly SpokeOffering<Value>[];
  footnote: string;
}

export interface SpokeStep {
  title: string;
  text: string;
}

export interface SpokeProcess extends SpokeSectionHeading {
  steps: readonly [SpokeStep, SpokeStep, SpokeStep, SpokeStep];
  ctas: readonly SpokeCta[];
}

export interface SpokeAccordionItem {
  title: string;
  text: string;
}

export interface SpokeLearnColumn {
  heading: string;
  items: readonly SpokeAccordionItem[];
}

export interface SpokeLearn extends SpokeSectionHeading {
  columns: readonly [SpokeLearnColumn, SpokeLearnColumn];
  footnote: string;
}

export interface SpokeFaqItem {
  question: string;
  answer: string;
}

export interface SpokeFaq extends SpokeSectionHeading {
  items: readonly SpokeFaqItem[];
  ctas: readonly SpokeCta[];
}

export interface SpokeField {
  label: string;
  placeholder?: string;
  required: boolean;
}

export interface SpokeSelectOption<Value extends string> {
  value: Value;
  label: string;
  /**
   * `productId` to send to /api/contacto. Empty when the option has no catalogue product: the API
   * rejects unknown ids with a 422.
   */
  productId: string;
  /** Put first in `message`, so the visitor's choice reaches the team even without a `productId`. */
  leadNote: string;
}

export interface SpokeSelectField<Value extends string> {
  label: string;
  required: boolean;
  options: readonly SpokeSelectOption<Value>[];
}

export interface SpokeContact<Value extends string> extends SpokeSectionHeading {
  formTitle: string;
  formBadge: string;
  fields: {
    name: SpokeField;
    phone: SpokeField;
    email: SpokeField;
    company?: SpokeField;
    message: SpokeField;
  };
  service: SpokeSelectField<Value | GuidanceValue>;
  /** Employers only. Goes into `message`, since the API has no field for it. */
  workforceSize?: { label: string; required: boolean; placeholder: string; options: readonly string[] };
  /** Exact consent text shown in the form and recorded by /api/contacto for this route. */
  consent: string;
  submitLabel: string;
  submittingLabel: string;
  footnote: string;
  success: { title: string; text: string; again: string };
  formType: FormType;
  productLine: ProductLine;
}

export interface SpokeFinalCta {
  heading: string;
  lead: string;
  ctas: readonly SpokeCta[];
}

/** Signed note from a named leader. */
export interface SpokeLeadership extends SpokeSectionHeading {
  portrait?: { src: string; alt: string };
  paragraphs: readonly string[];
  qualities: readonly SpokeStep[];
  signature: { name: string; role: string };
}

export interface SpokeCrossLink {
  heading: string;
  text: string;
  cta: SpokeLinkCta;
}

export interface SpokePage<Value extends string> {
  id: SpokeId;
  locale: SpokeLocale;
  meta: SpokeMeta;
  nav: { links: readonly SpokeNavLink[]; cta: SpokeNavLink };
  whatsapp: SpokeWhatsapp;
  hero: SpokeHero;
  explorer: SpokeExplorer<Value>;
  offerings: SpokeOfferings<Value>;
  process: SpokeProcess;
  learn: SpokeLearn;
  faq: SpokeFaq;
  contact: SpokeContact<Value>;
  finalCta: SpokeFinalCta;
  /** Long-form disclosure for the end of the page or the footer. */
  disclosure: string;
}

/** WhatsApp link with the page's prefilled message; `topic` names what the visitor was looking at. */
export function spokeWhatsappUrl(whatsapp: SpokeWhatsapp, topic?: string) {
  return whatsappUrl(topic ? whatsapp.topicMessage.replace("{topic}", topic) : whatsapp.defaultMessage);
}
