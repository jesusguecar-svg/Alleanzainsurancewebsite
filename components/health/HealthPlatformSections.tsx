"use client";

import { ArrowRight, MessageCircle, Plus } from "lucide-react";
import type { GoogleReviews } from "@/lib/google-reviews";
import { acaAgentCertification, licensingStatement } from "@/lib/content/health";
import { responsiveImg } from "@/lib/responsive-image";
import { getHealthWhatsapp } from "./HealthContact";
import { AlleanzaComparePlaceholder } from "./AlleanzaComparePlaceholder";
import { CoverageStage } from "./CoverageStage";
import { ReviewCarousel } from "./ReviewCarousel";
import f from "./faq.module.css";
import p from "./platform.module.css";

type LocaleProps = { locale: "es" | "en" };
const words = (locale: "es" | "en") => (es: string, en: string) => locale === "en" ? en : es;

function Accordion({ items }: { items: readonly (readonly [string, string])[] }) {
  return <div className={f.list}>{items.map(([title, text]) => <details key={title}><summary>{title}<Plus size={18} aria-hidden="true" /></summary><p>{text}</p></details>)}</div>;
}

export function CompareSection({ locale }: LocaleProps) {
  return <AlleanzaComparePlaceholder locale={locale} />;
}

export function CoverageCategories({ locale }: LocaleProps) {
  return <CoverageStage locale={locale} />;
}

export function HowAlleanzaWorks({ locale }: LocaleProps) {
  const t = words(locale);
  const steps = [
    [t("Nos cuentas tu situación", "You tell us your situation"), t("Tu código postal, quién vive contigo y qué médicos y medicamentos quieres conservar.", "Your ZIP code, who lives with you, and the doctors and prescriptions you want to keep.")],
    [t("Vemos qué opciones aplican", "We see which options apply"), t("Según tu ubicación y elegibilidad. No todos los tipos de cobertura aplican a todos.", "Based on your location and eligibility. Not every coverage type applies to everyone.")],
    [t("Las comparamos lado a lado", "We compare them side by side"), t("Red, medicamentos y costo completo: deducible, copagos y máximo de bolsillo, además de la prima.", "Network, prescriptions, and full cost: deductible, copays, and out-of-pocket maximum, plus the premium.")],
    [t("Tú decides", "You decide"), t("Sin compromiso. Un asesor con licencia responde tus preguntas por teléfono o Zoom.", "No obligation. A licensed advisor answers your questions by phone or Zoom.")],
  ];
  return <section id="como-funciona" className={p.mist} aria-labelledby="process-heading">
    <div className={`${p.section} ${p.process}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={p.processPhoto} {...responsiveImg({ src: "/health/paths/guidance.jpg", width: 1248, height: 832, alt: t("Escena ilustrativa: una pareja conversa con una asesora en una mesa", "Illustrative scene: a couple talks with an advisor at a table"), sizes: "(max-width: 900px) 100vw, 520px" })} />
      <div>
        <h2 id="process-heading" className={p.title}>{t("Cómo funciona", "How it works")}</h2>
        <ol className={p.steps}>{steps.map(([title, text]) => <li key={title}><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol>
        <div className={p.actions}>
          <a className={p.primary} href="#contacto" data-cta="health_path_advisor" data-product-line="health">{t("Hablar con un asesor", "Talk to an advisor")}</a>
          <a className={p.textLink} href="#compare" data-cta="health_path_explore" data-product-line="health">{t("Explorar por mi cuenta", "Explore on my own")}<ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>;
}

export function HealthTrust({ locale, reviews, reviewsUrl }: LocaleProps & { reviews: GoogleReviews | null; reviewsUrl?: string }) {
  return <ReviewCarousel locale={locale} reviews={reviews} reviewsUrl={reviewsUrl} />;
}

export function HealthFAQ({ locale }: LocaleProps) {
  const t = words(locale);
  const faqs: [string, string][] = [
    [t("¿Por dónde empiezo?", "Where do I start?"), t("Explora los tipos de cobertura y los factores que conviene comparar. No necesitas conocer la terminología ni dejar tus datos. Si necesitas orientación sobre tu situación, puedes hablar con un asesor.", "Explore the coverage types and the factors worth comparing. You don’t need to know the terminology or share your contact details. If you want guidance for your situation, you can talk to an advisor.")],
    [t("¿Cuál es la diferencia entre ACA y un seguro privado?", "What is the difference between ACA and private insurance?"), t("Los planes ACA del Marketplace también los emiten aseguradoras privadas y pueden incluir ayuda económica según elegibilidad. Fuera del Marketplace hay otras opciones privadas, algunas cumplen con ACA y otras tienen beneficios y límites diferentes. Hay que revisar cada producto.", "ACA Marketplace plans are also issued by private insurers and may include financial help based on eligibility. Other private options exist outside the Marketplace; some comply with ACA and others have different benefits and limits. Review each product.")],
    [t("¿Pueden ayudarme a inscribirme en el Marketplace para 2027?", "Can you help me enroll in the Marketplace for 2027?"), t(`Sí. ${acaAgentCertification.es} ${licensingStatement.es} La elegibilidad para ayuda con el costo y los planes disponibles dependen de tu estado y tu situación.`, `Yes. ${acaAgentCertification.en} ${licensingStatement.en} Eligibility for financial help and the plans available depend on your state and situation.`)],
    [t("¿Alleanza es una compañía de seguros?", "Is Alleanza an insurance carrier?"), t("Alleanza Insurance Corp. es una agencia independiente. Te ayuda a encontrar, comparar y entender productos de aseguradoras y plataformas autorizadas. La cobertura la emite la compañía aseguradora correspondiente.", "Alleanza Insurance Corp. is an independent agency. We help you find, compare, and understand products from authorized insurers and platforms. The applicable insurance company issues the coverage.")],
    [t("¿Puedo comparar opciones sin hablar inmediatamente con un agente?", "Can I explore without speaking to an agent right away?"), t("Sí, puedes explorar las categorías y aprender qué comparar sin hablar con un agente. La comparación personalizada de planes en Alleanza Compare está en desarrollo. Por ahora, un asesor puede ayudarte a revisar opciones específicas.", "Yes. Explore categories and learn what to compare without talking to an agent. Personalized plan comparison in Alleanza Compare is in development. For now, an advisor can help you review specific options.")],
    [t("¿Qué debo mirar además del precio mensual?", "What should I look at beyond the monthly price?"), t("El deducible, máximo de bolsillo, copagos y coseguro; también la red de médicos y hospitales, los medicamentos cubiertos, las exclusiones y los límites. Piensa tanto en el uso habitual como en una atención inesperada.", "Review the deductible, out-of-pocket maximum, copays, and coinsurance; also check doctors, hospitals, covered prescriptions, exclusions, and limits. Consider routine care as well as unexpected needs.")],
    [t("¿Qué significa HMO, PPO o EPO?", "What do HMO, PPO, and EPO mean?"), t("Son tipos de red. HMO y EPO generalmente cubren atención dentro de la red, salvo emergencias. PPO suele permitir atención fuera de la red a un costo mayor. Las referencias a especialistas y otras reglas dependen del plan; confirma sus condiciones.", "They describe network types. HMO and EPO plans generally cover in-network care, except emergencies. PPO plans usually allow out-of-network care at a higher cost. Specialist referrals and other rules depend on the plan; check its terms.")],
    [t("¿La cobertura complementaria reemplaza mi seguro médico?", "Does supplemental coverage replace health insurance?"), t("No. Puede pagar beneficios ante eventos cubiertos, según la póliza, pero no sustituye un seguro médico integral. Revisa montos, exclusiones, límites y períodos de espera.", "No. It may pay benefits for covered events, depending on the policy, but it does not replace comprehensive health insurance. Review benefit amounts, exclusions, limits, and waiting periods.")],
    [t("¿Puedo recibir ayuda a distancia?", "Can I get help remotely?"), t("Sí. Podemos orientarte por teléfono o de forma remota en los mercados donde nuestros agentes están autorizados y los productos están disponibles.", "Yes. We can provide phone or remote guidance in markets where our agents are licensed and products are available.")],
    [t("¿Las mismas compañías están disponibles en todos los estados?", "Are the same companies available in every state?"), t("No necesariamente. Las compañías, redes, productos y beneficios varían según la ubicación y la elegibilidad. Confirmamos la disponibilidad para tu situación antes de avanzar.", "Not necessarily. Companies, networks, products, and benefits vary by location and eligibility. We confirm availability for your situation before moving forward.")],
  ];
  return <section id="preguntas" className={`${p.section} ${f.faq}`} aria-labelledby="faq-heading">
    <div>
      <h2 id="faq-heading" className={p.title}>{t("Preguntas frecuentes", "Common questions")}</h2>
      <p className={p.lead}>{t("Si tu caso es distinto, un asesor puede responderte por WhatsApp.", "If your situation is different, an advisor can answer you on WhatsApp.")}</p>
      <div className={p.actions}><a className={p.secondary} href={getHealthWhatsapp(locale)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />{t("Escribir por WhatsApp", "Message on WhatsApp")}</a></div>
    </div>
    <Accordion items={faqs} />
  </section>;
}

/** Short explainers plus the terms worth comparing between plans (`#comparar`). */
export function HealthEducation({ locale }: LocaleProps) {
  const t = words(locale);
  const articles: [string, string][] = [
    [t("Bronce vs. Plata vs. Oro", "Bronze vs. Silver vs. Gold"), t("Los niveles describen cómo se reparten los costos, no la calidad de la atención. Compara prima y gastos al usar el plan. Si calificas para reducciones de costos compartidos, revisa las opciones Plata.", "Metal levels describe how costs are shared, not care quality. Compare premiums and costs when using care. If you qualify for cost-sharing reductions, review Silver options.")],
    ["HMO vs. PPO vs. EPO", t("Las siglas describen reglas de acceso. Revisa si debes usar proveedores de la red, si necesitas referencias y qué pasa con la atención fuera de la red.", "These names describe access rules. Check whether you must use in-network providers, need referrals, and how out-of-network care works.")],
    [t("Qué significa realmente tu deducible", "What your deductible really means"), t("Es lo que pagas por ciertos servicios cubiertos antes de que el plan comparta esos costos. Algunos servicios pueden tener copagos o estar cubiertos antes de alcanzarlo. Consulta el resumen de beneficios.", "It is what you pay for certain covered services before the plan shares those costs. Some services may have copays or be covered before you reach it. Check the summary of benefits.")],
    [t("ACA vs. seguro privado", "ACA vs. private insurance"), t("ACA no es una aseguradora: los planes del Marketplace los emiten compañías privadas. Fuera del Marketplace también hay planes, con requisitos y condiciones que debes revisar individualmente.", "ACA is not an insurer: private companies issue Marketplace plans. Plans also exist outside the Marketplace, with requirements and terms you should review individually.")],
    [t("¿Tu médico está dentro de la red?", "Is your doctor in the network?"), t("Busca el nombre exacto del plan en el directorio de la aseguradora. Confirma con el consultorio que acepta ese plan, no solo la compañía. Las redes pueden cambiar.", "Look up the exact plan in the insurer’s directory. Confirm with the doctor’s office that it accepts that plan, not just the company. Networks can change.")],
  ];
  const terms: [string, string][] = [
    [t("Prima mensual", "Monthly premium"), t("Lo que pagas por mantener la cobertura, incluso si no la usas.", "What you pay to keep coverage, even when you don’t use it.")],
    [t("Copagos y coseguro", "Copays and coinsurance"), t("El copago es una cantidad fija por servicio. El coseguro es el porcentaje que te corresponde pagar.", "A copay is a fixed amount per service. Coinsurance is the percentage you pay.")],
    [t("Máximo de bolsillo", "Out-of-pocket maximum"), t("En planes ACA, el límite anual por servicios cubiertos dentro de la red. No incluye primas ni servicios no cubiertos.", "For ACA plans, the annual limit for covered in-network services. Premiums and non-covered services are excluded.")],
    [t("Hospitales y especialistas", "Hospitals and specialists"), t("Revisa los centros cercanos y los especialistas que podrías necesitar.", "Check nearby facilities and the specialists you may need.")],
    [t("Medicamentos y telemedicina", "Prescriptions and telehealth"), t("Consulta la lista de medicamentos, sus costos y autorizaciones, y qué consultas virtuales cubre el plan.", "Review covered drugs, their costs and authorizations, and which virtual visits the plan covers.")],
  ];
  return <section id="aprender" className={`${p.section} ${f.education}`} aria-labelledby="education-heading">
    <h2 id="education-heading" className={p.title}>{t("Entiende tu cobertura antes de elegirla", "Understand your coverage before you choose it")}</h2>
    <div className={f.learn}>
      <div><h3>{t("Guías breves", "Short guides")}</h3><Accordion items={articles} /></div>
      <div id="comparar"><h3>{t("Qué comparar además del precio", "What to compare beyond the price")}</h3><Accordion items={terms} /></div>
    </div>
    <p className={p.legal}>{t("Información educativa general. Consulta las condiciones de cada plan. Fuentes:", "General educational information. Review each plan’s terms. Sources:")} <a href="https://www.healthcare.gov/choose-a-plan/plans-categories/" target="_blank" rel="noopener noreferrer">{t("categorías de planes", "plan categories")}</a> · <a href="https://www.healthcare.gov/choose-a-plan/plan-types/" target="_blank" rel="noopener noreferrer">{t("tipos de red", "network types")}</a> · <a href="https://www.healthcare.gov/glossary/out-of-pocket-maximum-limit/" target="_blank" rel="noopener noreferrer">{t("gastos de bolsillo", "out-of-pocket costs")}</a> (HealthCare.gov).</p>
  </section>;
}

export function HealthFinalCTA({ locale }: LocaleProps) {
  const t = words(locale);
  return <section className={p.final} aria-labelledby="final-heading">
    <div className={p.section}>
      <h2 id="final-heading" className={p.title}>{t("¿Listo para revisar tus opciones?", "Ready to review your options?")}</h2>
      <p className={p.lead}>{t("Habla con un asesor cuando te convenga, o sigue explorando a tu ritmo.", "Talk to an advisor when it suits you, or keep exploring at your own pace.")}</p>
      <div className={p.actions}>
        <a className={p.primary} href="#contacto" data-cta="health_talk_advisor" data-product-line="health">{t("Hablar con un asesor", "Talk to an advisor")}</a>
        <a className={p.secondary} href="#compare" data-cta="health_compare_options" data-product-line="health">{t("Comparar opciones", "Compare options")}</a>
      </div>
    </div>
  </section>;
}
