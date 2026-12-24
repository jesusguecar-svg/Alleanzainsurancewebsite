"use client";

import { useState } from "react";
import { ArrowRight, BadgePercent, Eye, Heart, MessageCircle, Plus, ShieldCheck, type LucideIcon } from "lucide-react";
import { healthServices, healthServicesEn, type HealthServiceId } from "@/lib/content/health";
import { useContactService } from "./contact-service";
import { getHealthWhatsapp } from "./HealthContact";
import c from "./compare.module.css";
import p from "./platform.module.css";

type Guidance = { fits: string; know: readonly string[] };

const icons: Record<HealthServiceId, LucideIcon> = { aca: Heart, private: ShieldCheck, dental: Eye, supplemental: Plus, discount: BadgePercent };

/** Plain-language orientation by coverage type. No prices, savings or availability claims. */
const guidance: Record<"es" | "en", Record<HealthServiceId, Guidance>> = {
  es: {
    aca: {
      fits: "Personas y familias sin seguro médico por su empleo, o que quieren saber si califican para ayuda con el costo.",
      know: ["Te inscribes durante la inscripción abierta o si tienes un evento de vida que califica.", "La ayuda económica depende de tus ingresos, tu hogar y tu elegibilidad.", "La red de médicos, el deducible y los medicamentos cubiertos cambian de un plan a otro."],
    },
    private: {
      fits: "Quienes quieren ver alternativas fuera del Marketplace según su presupuesto y su estado.",
      know: ["Algunos planes cumplen con ACA y otros no. Los que no cumplen pueden excluir condiciones preexistentes o limitar beneficios.", "La ayuda económica del Marketplace no se aplica a planes comprados fuera de él.", "Conviene leer la red, las exclusiones y los límites antes de elegir."],
    },
    dental: {
      fits: "Quienes quieren cobertura para limpiezas, tratamientos dentales, exámenes de la vista o lentes.",
      know: ["Algunos tratamientos pueden tener períodos de espera.", "Muchos planes dentales tienen un máximo anual de beneficios.", "No cubre atención médica general."],
    },
    supplemental: {
      fits: "Quienes ya tienen seguro médico y quieren un beneficio adicional ante un accidente, una hospitalización o una enfermedad cubierta.",
      know: ["No sustituye un seguro médico integral.", "Paga solo por los eventos y montos que indica la póliza.", "Puede tener exclusiones, límites y períodos de espera."],
    },
    discount: {
      fits: "Quienes buscan tarifas con descuento en servicios de proveedores participantes.",
      know: ["No es un seguro médico ni lo sustituye: tú pagas al proveedor la tarifa con descuento.", "Solo aplica con proveedores participantes.", "Tiene cuotas y condiciones de membresía."],
    },
  },
  en: {
    aca: {
      fits: "People and families without health insurance through work, or who want to find out if they qualify for help with the cost.",
      know: ["You enroll during Open Enrollment or after a qualifying life event.", "Financial help depends on your income, household, and eligibility.", "Doctor networks, deductibles, and covered prescriptions differ from plan to plan."],
    },
    private: {
      fits: "People who want to see alternatives outside the Marketplace based on their budget and state.",
      know: ["Some plans comply with ACA and others don’t. Those that don’t may exclude pre-existing conditions or limit benefits.", "Marketplace financial help does not apply to plans bought outside it.", "Read the network, exclusions, and limits before choosing."],
    },
    dental: {
      fits: "People who want coverage for cleanings, dental treatment, eye exams, or glasses.",
      know: ["Some treatments may have waiting periods.", "Many dental plans have an annual benefit maximum.", "It does not cover general medical care."],
    },
    supplemental: {
      fits: "People who already have health insurance and want an additional benefit after a covered accident, hospital stay, or illness.",
      know: ["It does not replace comprehensive health insurance.", "It pays only for the events and amounts stated in the policy.", "It may have exclusions, limits, and waiting periods."],
    },
    discount: {
      fits: "People looking for discounted rates on services from participating providers.",
      know: ["It is not health insurance and does not replace it: you pay the provider the discounted rate.", "It only applies with participating providers.", "It has membership fees and terms."],
    },
  },
};

/** Interactive coverage guide. It does not quote, check availability or collect personal information. */
export function AlleanzaComparePlaceholder({ locale = "es" }: { locale?: "es" | "en" }) {
  const t = (es: string, en: string) => (locale === "en" ? en : es);
  const [selected, setSelected] = useState<HealthServiceId>("aca");
  const chooseService = useContactService();
  const services = locale === "en" ? healthServicesEn : healthServices;
  const choice = services.find(service => service.id === selected)!;
  const { fits, know } = guidance[locale][selected];

  return <section id="compare" className={p.mist} aria-labelledby="compare-heading" data-component="alleanza-coverage-explorer">
    <div className={p.section}>
      <h2 id="compare-heading" className={p.title}>{t("¿Qué cobertura quieres revisar?", "Which coverage do you want to review?")}</h2>
      <p className={p.lead}>{t("Elige una opción y mira para quién suele tener sentido y qué debes tener en cuenta.", "Pick an option to see who it usually suits and what to keep in mind.")}</p>
      <div className={c.explorer}>
        <fieldset className={c.options}>
          <legend className="sr-only">{t("Tipo de cobertura", "Coverage type")}</legend>
          {services.map(({ id, title }) => {
            const Icon = icons[id];
            return <label key={id} className={c.option}>
              <input type="radio" name="compare-interest" value={id} checked={selected === id} onChange={() => setSelected(id)} />
              <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              <span>{title}</span>
            </label>;
          })}
        </fieldset>
        <div className={c.panel}>
          <div className={c.summary} aria-live="polite">
            <h3>{choice.title}</h3>
            <p className={c.description}>{choice.description}</p>
            <div className={c.columns}>
              <div><h4>{t("Para quién suele tener sentido", "Who it usually suits")}</h4><p>{fits}</p></div>
              <div><h4>{t("Qué tener en cuenta", "What to keep in mind")}</h4><ul>{know.map(item => <li key={item}>{item}</li>)}</ul></div>
            </div>
          </div>
          <div className={p.actions}>
            <a className={p.primary} href="#contacto" onClick={() => chooseService(selected)} data-cta="health_compare_advisor" data-product-line="health">{t("Revisar con un asesor", "Review with an advisor")}</a>
            <a className={p.secondary} href={getHealthWhatsapp(locale, choice.title)} target="_blank" rel="noopener noreferrer" aria-label={t(`Escribir por WhatsApp sobre ${choice.title}`, `Message on WhatsApp about ${choice.title}`)}><MessageCircle size={18} aria-hidden="true" />WhatsApp</a>
            <a className={p.textLink} href={`#coverage-${selected}`} aria-label={t(`Ver qué revisamos: ${choice.title}`, `See what we review: ${choice.title}`)}>{t("Ver qué revisamos", "See what we review")}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <p className={p.legal}>{t("Guía educativa, no una cotización. Precios, planes y elegibilidad varían según tu ubicación y situación.", "An educational guide, not a quote. Prices, plans, and eligibility vary by location and situation.")}</p>
    </div>
  </section>;
}
