"use client";

import { ArrowRight, Check } from "lucide-react";
import { acaAgentCertification, healthServices, healthServicesEn, licensingStatement, type HealthServiceId } from "@/lib/content/health";
import { responsiveImg } from "@/lib/responsive-image";
import { useContactService } from "./contact-service";
import p from "./platform.module.css";
import s from "./coverage-stage.module.css";

const photoPosition: Record<HealthServiceId, string> = { aca: "88% center", private: "72% center", dental: "78% center", supplemental: "82% center", discount: "78% center" };

/** The coverage types. Each row keeps its `coverage-<id>` anchor: legacy product URLs redirect to them. */
export function CoverageStage({ locale }: { locale: "es" | "en" }) {
  const t = (es: string, en: string) => (locale === "en" ? en : es);
  const services = locale === "en" ? healthServicesEn : healthServices;
  const chooseService = useContactService();
  const descriptions: Partial<Record<HealthServiceId, string>> = {
    aca: t("Planes disponibles en el Marketplace según tu ubicación y situación.", "Plans available on the Marketplace based on your location and situation."),
    private: t("Alternativas fuera del Marketplace, cuando pueden tener sentido para tu situación.", "Alternatives outside the Marketplace, when they may make sense for you."),
    dental: t("Coberturas diseñadas para servicios dentales y de visión.", "Coverage designed for dental and vision services."),
    supplemental: t("Beneficios adicionales para situaciones como accidentes, hospitalización o enfermedades graves.", "Additional benefits for situations such as accidents, hospitalization, or serious illness."),
  };
  const notes: Partial<Record<HealthServiceId, string>> = {
    aca: t(`El Marketplace es un mercado, no una aseguradora ni una alianza corporativa. ${acaAgentCertification.es} ${licensingStatement.es}`, `The Marketplace is a marketplace, not an insurance company or a corporate partnership. ${acaAgentCertification.en} ${licensingStatement.en}`),
    private: t("Los beneficios y las condiciones pueden ser distintos a los de un plan ACA. Revisa exclusiones y límites antes de elegir.", "Benefits and terms may differ from an ACA plan. Review exclusions and limits before choosing."),
    supplemental: t("La cobertura complementaria no sustituye un seguro médico integral.", "Supplemental coverage does not replace comprehensive health insurance."),
  };

  return <section id="coberturas" className={p.section} aria-labelledby="coverage-types-heading">
    <h2 id="coverage-types-heading" className={p.title}>{t("Tipos de cobertura que revisamos contigo", "Coverage types we review with you")}</h2>
    <ul className={s.list}>
      {services.map(service => <li key={service.id} id={`coverage-${service.id}`} className={s.row}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.photo} {...responsiveImg({ src: `/health/coverage/${service.id}.jpg`, width: 2400, height: 1350, alt: "", sizes: "180px" })} style={{ objectPosition: photoPosition[service.id] }} />
        <div>
          <h3>{service.title}</h3>
          <p>{descriptions[service.id] ?? service.description}</p>
        </div>
        <ul className={s.details}>{service.details.map(detail => <li key={detail}><Check size={16} aria-hidden="true" />{detail}</li>)}</ul>
        <a className={p.textLink} href="#contacto" onClick={() => chooseService(service.id)} data-cta="health_coverage_advisor" data-product-line="health" aria-label={t(`Consultar sobre ${service.title}`, `Ask about ${service.title}`)}>{t("Consultar", "Ask about it")}<ArrowRight size={16} aria-hidden="true" /></a>
        {notes[service.id] ? <p className={s.note}>{notes[service.id]}</p> : null}
      </li>)}
    </ul>
    <p className={p.legal}>{t("Escenas ilustrativas. La disponibilidad de compañías, productos y beneficios puede variar según el estado, la elegibilidad y las condiciones de cada cobertura. Este sitio no pertenece al gobierno federal ni implica su respaldo.", "Illustrative scenes. Company, product, and benefit availability may vary by state, eligibility, and coverage terms. This website is not operated or endorsed by the federal government.")}</p>
  </section>;
}
