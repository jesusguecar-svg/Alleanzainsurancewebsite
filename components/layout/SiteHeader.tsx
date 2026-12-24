"use client";

import { ArrowRight, Instagram, Menu, MessageCircle } from "lucide-react";
import { useState } from "react";
import { whatsappUrl } from "@/lib/config/contact";
import { instagramProfileUrl } from "@/lib/config/site";
import { Logo } from "../Logo";

export type NavLink = { href: string; label: string };

/**
 * Shared header for every route. Links are passed in, because the health
 * landing navigates by in-page anchor while the portal and spokes navigate
 * between routes.
 */
export function SiteHeader({
  links,
  cta,
  locale = "es",
}: {
  links: NavLink[];
  cta?: { href: string; label: string };
  locale?: "es" | "en";
}) {
  const [open, setOpen] = useState(false);
  const whatsappHref = whatsappUrl(
    locale === "en"
      ? "Hi, I’d like to speak with an advisor at Alleanza Insurance."
      : "Hola, me gustaría hablar con un asesor de Alleanza Insurance.",
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/60 bg-white/85 px-5 py-3 shadow-[0_12px_40px_rgba(6,20,49,.08)] backdrop-blur-xl md:px-7">
        <a href="/" aria-label={locale === "en" ? "Alleanza Insurance Corp. — home" : "Alleanza Insurance Corp. — inicio"} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan">
          <Logo width={175} />
        </a>

        <nav aria-label={locale === "en" ? "Primary" : "Principal"} className="hidden items-center gap-7 text-[13px] font-medium lg:flex">
          {links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-cyan"
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={locale === "en" ? "WhatsApp" : "WhatsApp"}
            className="grid h-10 w-10 place-items-center rounded-full border border-[#15803d]/25 bg-[#15803d]/10 text-[#15803d] transition hover:border-[#15803d] hover:bg-[#15803d] hover:text-white"
          >
            <MessageCircle size={18} aria-hidden="true" />
          </a>
          <a href={instagramProfileUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full border border-navy/15 text-navy transition hover:border-cyan hover:text-cyan">
            <Instagram size={18} aria-hidden="true" />
          </a>
          {cta && (
            <a href={cta.href} data-cta="header_cta" className="hidden items-center gap-2 rounded-full bg-cyan px-5 py-3 text-xs font-semibold text-navy shadow-[0_8px_25px_rgba(4,192,254,.35)] transition hover:-translate-y-0.5 md:flex">
              {cta.label} <ArrowRight aria-hidden="true" size={15} />
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={locale === "en" ? "Open menu" : "Abrir menú"}
          className="grid min-h-11 min-w-11 place-items-center lg:hidden"
        >
          <Menu aria-hidden="true" />
        </button>
      </div>

      {open && (
        <nav id="menu-movil" aria-label={locale === "en" ? "Primary" : "Principal"} className="mx-auto mt-2 flex max-w-7xl flex-col gap-4 rounded-2xl bg-white p-6 shadow-xl lg:hidden">
          {links.map((link) => {
            const external = link.href.startsWith("http");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.label}
              </a>
            );
          })}
          {cta && <a href={cta.href} data-cta="header_cta" onClick={() => setOpen(false)} className="font-semibold text-cyan">{cta.label}</a>}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="inline-flex items-center gap-2 font-semibold text-[#15803d]">
            <MessageCircle size={16} aria-hidden="true" /> {locale === "en" ? "Message us on WhatsApp" : "Escribir por WhatsApp"}
          </a>
        </nav>
      )}
    </header>
  );
}
