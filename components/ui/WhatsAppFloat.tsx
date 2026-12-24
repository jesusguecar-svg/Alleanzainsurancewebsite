"use client";

import { usePathname } from "next/navigation";
import { whatsappUrl } from "@/lib/config/contact";

function WhatsAppMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.06 0C5.48 0 .12 5.36.12 11.94c0 2.1.55 4.16 1.6 5.97L0 24l6.28-1.65a11.9 11.9 0 0 0 5.77 1.47h.01c6.58 0 11.94-5.36 11.94-11.94a11.86 11.86 0 0 0-3.48-8.4Zm-8.46 18.32h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.73.98 1-3.63-.24-.37a9.89 9.89 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.92-9.92a9.86 9.86 0 0 1 7.01 2.91 9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.92 9.92Zm5.44-7.43c-.3-.15-1.76-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function messageFor(pathname: string, english: boolean) {
  if (pathname.startsWith("/health") || pathname.startsWith("/en/health") || pathname.startsWith("/aprende") || pathname.startsWith("/en/learn")) {
    return english
      ? "Hi, I’d like guidance on 2027 health insurance options."
      : "Hola, me gustaría recibir orientación sobre opciones de seguro médico para 2027.";
  }
  if (pathname.startsWith("/life")) {
    return "Hola, me gustaría recibir orientación sobre opciones de seguro de vida.";
  }
  if (pathname.startsWith("/employers")) {
    return "Hi, I’d like information about voluntary supplemental benefits for our team.";
  }
  if (pathname.startsWith("/work")) {
    return "Hola, me interesa conocer la oportunidad de carrera en Alleanza Insurance.";
  }
  return english
    ? "Hi, I’d like to speak with an advisor at Alleanza Insurance."
    : "Hola, me gustaría hablar con un asesor de Alleanza Insurance.";
}

/**
 * Persistent floating WhatsApp entry point using the confirmed corporate WhatsApp line
 * (lib/config/contact.ts). Automatically tracked as `whatsapp_click` with
 * `cta_location="floating_whatsapp"` by lib/analytics/clicks.ts.
 */
export function WhatsAppFloat({ locale }: { locale: "es" | "en" }) {
  const pathname = usePathname() || "/";
  // Property & Casualty is currently "Próximamente" (not offered).
  if (pathname.startsWith("/property-casualty")) return null;

  const english = locale === "en" || pathname.startsWith("/en/") || pathname.startsWith("/employers");
  const href = whatsappUrl(messageFor(pathname, english));

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      data-cta-location="floating_whatsapp"
      aria-label={
        english
          ? "Message Alleanza Insurance on WhatsApp (opens in a new tab)"
          : "Escribir por WhatsApp a Alleanza Insurance (se abre en una pestaña nueva)"
      }
      className="fixed bottom-5 right-5 z-[110] inline-flex min-h-12 items-center gap-2.5 rounded-full bg-[#15803d] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(6,20,49,.45)] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-[#166534] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
    >
      <WhatsAppMark className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
