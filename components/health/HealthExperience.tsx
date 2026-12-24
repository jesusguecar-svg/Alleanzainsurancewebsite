"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "../Logo";
import { LanguageSwitch } from "../LanguageSwitch";
import { SiteFooter } from "../layout/SiteFooter";
import { EnglishSiteFooter } from "../layout/EnglishSiteFooter";
import { CoverageMap } from "./CoverageMap";
import { CinematicHealthHero } from "./CinematicHealthHero";
import { ContactServiceContext } from "./contact-service";
import { HealthCarrierLogos } from "./HealthCarrierLogos";
import { HealthCredibility } from "./HealthCredibility";
import { HealthContact } from "./HealthContact";
import { OpenEnrollmentNotice } from "./OpenEnrollmentNotice";
import type { OpenEnrollmentPhase } from "@/lib/content/open-enrollment";
import { CompareSection, CoverageCategories, HealthEducation, HealthFAQ, HealthFinalCTA, HealthTrust, HowAlleanzaWorks } from "./HealthPlatformSections";
import type { GoogleReviews } from "@/lib/google-reviews";
import s from "./health.module.css";
import p from "./platform.module.css";

export default function HealthExperience({ reviews, reviewsUrl, locale = "es", guides, openEnrollmentPhase = null }: { reviews: GoogleReviews | null; reviewsUrl?: string; locale?: "es" | "en"; guides?: ReactNode; openEnrollmentPhase?: OpenEnrollmentPhase | null | "pending" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formService, setFormService] = useState("guidance");
  const [formState, setFormState] = useState("");
  const reduced = useReducedMotion();
  const en = locale === "en";
  const links = [["#coberturas", en ? "Coverage" : "Coberturas"], ["#presencia", en ? "Where we work" : "Dónde estamos"], ["#como-funciona", en ? "How it works" : "Cómo funciona"], ["#preguntas", en ? "Questions" : "Preguntas"], ["#aprender", en ? "Learn" : "Aprender"]];

  useEffect(() => {
    document.documentElement.lang = locale;
    const previous = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = reduced ? "auto" : "smooth";
    return () => { document.documentElement.lang = "es"; document.documentElement.style.scrollBehavior = previous; };
  }, [locale, reduced]);

  function toContact(state: string) {
    setFormState(state);
    const section = document.getElementById("contacto");
    section?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    section?.querySelector<HTMLInputElement>("input[name=name]")?.focus({ preventScroll: true });
  }

  return <div className={`${s.page} ${p.platform}`} lang={locale}>
    <a className={s.skipLink} href="#contenido">{en ? "Skip to content" : "Saltar al contenido"}</a>
    <header className={s.header} onKeyDown={event => { if (event.key === "Escape" && menuOpen) { setMenuOpen(false); document.getElementById("health-menu-toggle")?.focus(); } }}>
      <div className={s.headerInner}>
        <a className={s.logo} href="/" aria-label={en ? "Alleanza Insurance Corp. — home" : "Alleanza Insurance Corp. — inicio"}><Logo width={164} /></a>
        <a className={s.headerCategory} href={en ? "/en/health" : "/health"}>{en ? "Health" : "Salud"}</a>
        <nav className={s.desktopNav} aria-label={en ? "Health navigation" : "Navegación de salud"}>{links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <LanguageSwitch locale={locale} spanishHref="/health" englishHref="/en/health" preserveHash className={s.language} />
        <a href="#compare" className={s.headerCta} data-cta="health_header_compare" data-product-line="health">{en ? "Compare options" : "Comparar opciones"}</a>
        <button id="health-menu-toggle" type="button" className={s.menuButton} aria-label={menuOpen ? (en ? "Close menu" : "Cerrar menú") : (en ? "Open menu" : "Abrir menú")} aria-expanded={menuOpen} aria-controls="health-menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}</button>
      </div>
      <nav id="health-menu" hidden={!menuOpen} className={s.mobileNav} aria-label={en ? "Mobile navigation" : "Navegación móvil"}>{[["#compare", en ? "Compare options" : "Comparar opciones"], ...links, ["#contacto", en ? "Talk to an advisor" : "Hablar con un asesor"]].map(([href, label]) => <a href={href} key={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
    </header>
    <ContactServiceContext.Provider value={setFormService}>
      <main id="contenido">
        <OpenEnrollmentNotice locale={locale} serverPhase={openEnrollmentPhase} />
        <CinematicHealthHero locale={locale} />
        <CompareSection locale={locale} />
        <HealthCarrierLogos locale={locale} />
        <CoverageCategories locale={locale} />
        <HowAlleanzaWorks locale={locale} />
        <CoverageMap locale={locale} onChoose={toContact} />
        <HealthCredibility locale={locale} reviews={reviews} />
        <HealthTrust locale={locale} reviews={reviews} reviewsUrl={reviewsUrl} />
        <HealthFAQ locale={locale} />
        <div className={p.advisor}><HealthContact locale={locale} selectedState={formState} onState={setFormState} selectedService={formService} onService={setFormService} /></div>
        <HealthEducation locale={locale} />
        {guides}
        <HealthFinalCTA locale={locale} />
      </main>
    </ContactServiceContext.Provider>
    {en ? <EnglishSiteFooter /> : <SiteFooter editorial />}
  </div>;
}
