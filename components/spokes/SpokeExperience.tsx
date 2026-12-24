"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Check, Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "../Logo";
import { SiteFooter } from "../layout/SiteFooter";
import { EnglishSiteFooter } from "../layout/EnglishSiteFooter";
import {
  spokeWhatsappUrl,
  type SpokePage,
  type SpokeCta,
  type SpokeLeadership,
  type SpokeCrossLink,
  type SpokeSectionHeading,
} from "@/lib/content/spoke-types";
import { SpokeContact } from "./SpokeContact";
import s from "./spoke.module.css";

type Page = SpokePage<string> & { leadership?: SpokeLeadership; crossLink?: SpokeCrossLink };
const visuals = {
  life: {
    theme: "alleanza",
    label: "Vida",
    hero: "/media/spokes/life-hero.jpg",
    heroVideo: "/media/spokes/life-hero.mp4",
    process: "/media/spokes/life-process.jpg",
  },
  academy: {
    theme: "academy",
    label: "Academia",
    hero: "/cinematic/people/academia.jpg",
    heroVideo: undefined as string | undefined,
    process: "/health/journey/situation.jpg",
  },
  work: {
    theme: "villard",
    label: "Agencia Villard",
    hero: "/media/spokes/work-hero.jpg",
    heroVideo: "/media/spokes/work-hero.mp4",
    process: "/media/spokes/work-process.jpg",
  },
  employers: {
    theme: "alleanza",
    label: "Employers",
    hero: "/media/spokes/employers-hero.jpg",
    heroVideo: "/media/spokes/employers-hero.mp4",
    process: "/media/spokes/employers-process.jpg",
  },
};

function HeroVisual({ poster, videoSrc }: { poster: string; videoSrc?: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (reduce.matches) {
        video.pause();
      } else {
        void video.play().catch(() => undefined);
      }
    };
    sync();
    reduce.addEventListener("change", sync);
    return () => reduce.removeEventListener("change", sync);
  }, []);

  if (videoSrc) {
    return (
      <video
        ref={videoRef}
        className={s.photo}
        src={videoSrc}
        poster={poster}
        width={1080}
        height={810}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
    );
  }
  return (
    <Image
      priority
      className={s.photo}
      alt=""
      src={poster}
      width={1080}
      height={810}
      sizes="(max-width: 800px) 100vw, (max-width: 1300px) 44vw, 540px"
    />
  );
}

function Header({ page }: { page: Page }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const en = page.locale === "en";
  const { links, cta } = page.nav;
  const anchors = links.map((link) => (
    <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
      {link.label}
    </a>
  ));
  return (
    <header
      className={s.header}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={s.bar}>
        <a href="/" aria-label={en ? "Alleanza Insurance home" : "Inicio de Alleanza Insurance"}>
          {page.id === "academy" ? (
            <Image
              src="/brand/academy/academy-logo-dark-horizontal.svg"
              width={144}
              height={49}
              alt="Alleanza Academy"
            />
          ) : page.id === "work" ? (
            <Image
              src="/brand/carriers/globe-life-family-heritage.svg"
              width={176}
              height={40}
              alt="Globe Life Family Heritage Division"
            />
          ) : (
            <Logo width={164} />
          )}
        </a>
        <a className={s.category} href={page.meta.path}>
          {visuals[page.id].label}
        </a>
        <nav className={s.desktop} aria-label={en ? "Page sections" : "Secciones de la página"}>
          {anchors}
        </nav>
        <a
          href={cta.href}
          onClick={() => setOpen(false)}
          data-cta={page.id + "_header"}
          data-product-line={page.contact.productLine}
          className={s.primary}
        >
          {cta.label}
        </a>
        <button
          ref={toggle}
          type="button"
          aria-label={open ? (en ? "Close menu" : "Cerrar menú") : en ? "Menu" : "Menú"}
          aria-expanded={open}
          aria-controls="spoke-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav hidden={!open} className={s.drawer} id="spoke-menu" aria-label={en ? "Mobile navigation" : "Navegación móvil"}>
        {anchors}
        <a
          href={cta.href}
          data-cta={page.id + "_mobile"}
          data-product-line={page.contact.productLine}
          onClick={() => setOpen(false)}
        >
          {cta.label}
        </a>
      </nav>
    </header>
  );
}

function Heading({ section }: { section: SpokeSectionHeading }) {
  return (
    <div className={s.heading}>
      <h2>{section.heading}</h2>
      {section.lead && <p>{section.lead}</p>}
    </div>
  );
}
function Checks({ items }: { items: readonly string[] }) {
  return (
    <ul className={s.checks}>
      {items.map((item) => (
        <li key={item}>
          <Check size={18} aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}
function Leadership({ content }: { content: SpokeLeadership }) {
  const { portrait, signature, qualities, paragraphs } = content;
  return (
    <section className={s.frame} id={content.id}>
      <div className={s.letter}>
        <div>
          {portrait ? (
            <Image
              src={portrait.src}
              alt={portrait.alt}
              width={220}
              height={220}
              className={s.portrait}
              sizes="168px"
            />
          ) : (
            <span aria-hidden="true" className={s.monogram}>
              CV
            </span>
          )}
          <Heading section={content} />
        </div>
        <div>
          <blockquote>
            {paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </blockquote>
          <strong>{signature.name}</strong>
          <small>{signature.role}</small>
        </div>
      </div>
      <div className={s.qualities}>
        {qualities.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function SpokeExperience({ page }: { page: Page }) {
  const { id, hero, explorer, leadership, offerings, process, learn, faq, crossLink, finalCta } = page;
  const en = page.locale === "en";
  const visual = visuals[id];
  const [choice, choose] = useState(explorer.options[0]);
  const [service, setService] = useState("guidance");
  const line = page.contact.productLine;
  function action(cta: SpokeCta) {
    const whatsapp = cta.kind === "whatsapp";
    const external = whatsapp || cta.external;
    return (
      <a
        key={cta.cta}
        className={s[cta.variant]}
        href={whatsapp ? spokeWhatsappUrl(page.whatsapp, cta.topic) : cta.href}
        data-cta={cta.cta}
        data-product-line={line}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {whatsapp && <MessageCircle aria-hidden="true" size={17} />}
        {cta.label}
        {!whatsapp && (external ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />)}
      </a>
    );
  }
  function actions(ctas: readonly SpokeCta[]) {
    return <div className={s.actions}>{ctas.map(action)}</div>;
  }
  function consult(value: string, label: string, location: string) {
    return (
      <a
        href="#contacto"
        className={location === "explorer" ? s.primary : s.text}
        data-cta={id + "_" + location}
        data-product-line={line}
        onClick={() => setService(value)}
      >
        {label}
        <ArrowRight size={16} />
      </a>
    );
  }
  const heroActions = hero.ctas.some((cta) => cta.kind === "whatsapp")
    ? hero.ctas
    : [
        ...hero.ctas.slice(0, 1),
        { kind: "whatsapp", variant: "secondary", label: "WhatsApp", cta: id + "_hero_whatsapp" } as const,
        ...hero.ctas.slice(1),
      ];
  return (
    <div lang={page.locale} className={s.page + " " + s[visual.theme]}>
      <a className={s.skip} href="#contenido">
        {en ? "Skip to content" : "Saltar al contenido"}
      </a>
      <Header page={page} />
      <main id="contenido">
        <section className={s.frame + " " + s.hero}>
          <div className={s.split}>
            <div>
              <h1>{hero.headline}</h1>
              <p>{hero.lead}</p>
              {actions(heroActions)}
              <Checks items={hero.trust} />
            </div>
            <HeroVisual poster={visual.hero} videoSrc={visual.heroVideo} />
          </div>
          <small>{hero.disclaimer}</small>
        </section>
        <section id={explorer.id} className={s.mist}>
          <div className={s.frame}>
            <Heading section={explorer} />
            <div className={s.explorer}>
              <fieldset>
                <legend className="sr-only">{explorer.legend}</legend>
                {explorer.options.map((option) => (
                  <label key={option.id}>
                    <input
                      type="radio"
                      name="interest"
                      value={option.id}
                      checked={choice.id === option.id}
                      onChange={() => {
                        choose(option);
                        setService(option.serviceValue);
                      }}
                    />
                    <span>
                      <strong>{option.title}</strong>
                      {option.description}
                    </span>
                  </label>
                ))}
              </fieldset>
              <div className={s.panel}>
                <div aria-live="polite" aria-atomic="true">
                  <h3>{choice.title}</h3>
                  <h4>{explorer.fitsLabel}</h4>
                  <p>{choice.fits}</p>
                  <h4>{explorer.knowLabel}</h4>
                  <Checks items={choice.know} />
                </div>
                <div className={s.actions}>
                  {consult(choice.serviceValue, choice.ctaLabel ?? explorer.primaryLabel, "explorer")}
                  {action({
                    kind: "whatsapp",
                    topic: choice.whatsappTopic,
                    variant: "secondary",
                    label: explorer.whatsappLabel,
                    cta: id + "_explorer_whatsapp",
                  })}
                  {action({
                    kind: "link",
                    href: "#" + choice.anchorId,
                    variant: "text",
                    label: explorer.detailLabel,
                    cta: id + "_detail",
                  })}
                </div>
              </div>
            </div>
            <small>{explorer.footnote}</small>
          </div>
        </section>
        {leadership && <Leadership content={leadership} />}
        <section className={s.frame} id={offerings.id}>
          <Heading section={offerings} />
          {offerings.items.map((item) => (
            <article key={item.id} id={item.anchorId} className={s.row}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.note && <small>{item.note}</small>}
              </div>
              <Checks items={item.details} />
              <div>
                {item.serviceValue && consult(item.serviceValue, offerings.rowCtaLabel, "row_" + item.id)}
                {item.link && action(item.link)}
              </div>
            </article>
          ))}
          <small>{offerings.footnote}</small>
        </section>
        <section className={s.mist} id={process.id}>
          <div className={s.frame + " " + s.split}>
            <div>
              <Heading section={process} />
              <ol className={s.steps}>
                {process.steps.map((step) => (
                  <li key={step.title}>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </li>
                ))}
              </ol>
              {actions(process.ctas)}
            </div>
            <Image
              className={s.photo}
              src={visual.process}
              width={1080}
              height={608}
              alt=""
              sizes="(max-width:800px) 100vw, 540px"
            />
          </div>
        </section>
        <section className={s.frame} id={learn.id}>
          <Heading section={learn} />
          <div className={s.columns}>
            {learn.columns.map((column) => (
              <div key={column.heading}>
                <h3>{column.heading}</h3>
                {column.items.map((item) => (
                  <details key={item.title}>
                    <summary>{item.title}</summary>
                    <p>{item.text}</p>
                  </details>
                ))}
              </div>
            ))}
          </div>
          <small>{learn.footnote}</small>
        </section>
        <section className={s.frame + " " + s.faq} id={faq.id}>
          <div>
            <Heading section={faq} />
            {actions(faq.ctas)}
          </div>
          <div>
            {faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        {crossLink && (
          <section className={s.frame + " " + s.cross}>
            <div>
              <h2>{crossLink.heading}</h2>
              <p>{crossLink.text}</p>
            </div>
            {action(crossLink.cta)}
          </section>
        )}
        <SpokeContact page={page} service={service} onService={setService} />
        <section className={s.final}>
          <div className={s.frame}>
            {id === "academy" && (
              <Image
                src="/brand/academy/academy-logo-light-horizontal.svg"
                alt="Alleanza Academy"
                width={178}
                height={61}
              />
            )}
            <h2>{finalCta.heading}</h2>
            <p>{finalCta.lead}</p>
            {actions(finalCta.ctas)}
          </div>
        </section>
        <p className={s.frame + " " + s.disclosure}>{page.disclosure}</p>
      </main>
      {en ? <EnglishSiteFooter /> : <SiteFooter editorial />}
    </div>
  );
}
