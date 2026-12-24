import { ArrowDown, Check, MessageCircle } from "lucide-react";
import { responsiveImg } from "@/lib/responsive-image";
import { getHealthWhatsapp } from "./HealthContact";
import h from "./cinematic-hero.module.css";
import p from "./platform.module.css";

export function CinematicHealthHero({ locale = "es" }: { locale?: "es" | "en" }) {
  const t = (es: string, en: string) => (locale === "en" ? en : es);
  const trust = [
    t("Agencia independiente", "Independent agency"),
    t("Agentes con licencia según el estado y el producto", "Agents licensed for your state and product"),
    t("Atención en español e inglés", "Guidance in English and Spanish"),
  ];

  return <section className={h.hero} aria-labelledby="health-title" data-cta-location="health_hero">
    <div className={h.layout}>
      <div>
        <h1 id="health-title" className={h.title}>{t("Compara seguros de salud con un agente con licencia, en español", "Compare health insurance with a licensed agent, in English or Spanish")}</h1>
        <p className={h.lead}>{t("Obamacare (ACA), seguro médico privado, dental, visión y protección complementaria. Te explicamos las diferencias para que elijas con calma, sin costo adicional por la orientación.", "Obamacare (ACA), private health, dental, vision, and supplemental coverage. We explain the differences so you can choose calmly, at no extra cost for the guidance.")}</p>
        <div className={p.actions}>
          <a className={p.primary} href="#contacto" data-cta="health_hero_advisor" data-product-line="health">{t("Hablar con un asesor", "Talk to an advisor")}</a>
          <a className={p.secondary} href={getHealthWhatsapp(locale)} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" />WhatsApp</a>
          <a className={p.textLink} href="#compare" data-cta="health_hero_compare" data-product-line="health">{t("Comparar opciones", "Compare options")}<ArrowDown size={16} aria-hidden="true" /></a>
        </div>
        <ul className={h.trust}>{trust.map(item => <li key={item}><Check size={16} aria-hidden="true" />{item}</li>)}</ul>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={h.photo} {...responsiveImg({ src: "/cinematic/people/salud.jpg", width: 1536, height: 1024, alt: t("Una madre y su hija sonríen y se abrazan", "A mother and daughter smile and hug"), sizes: "(max-width: 900px) 100vw, 560px", priority: true })} />
    </div>
    <p className={h.disclaimer}>{t("Alleanza Insurance Corp. es una agencia independiente. Las pólizas son emitidas por las compañías aseguradoras correspondientes y están sujetas a disponibilidad, elegibilidad, exclusiones y términos. Imagen ilustrativa.", "Alleanza Insurance Corp. is an independent agency. Policies are issued by the applicable insurance companies and are subject to availability, eligibility, exclusions, and terms. Illustrative image.")}</p>
  </section>;
}
