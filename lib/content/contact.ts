import { offeredLines, offeredProducts, type Product } from "./products";

export type ContactRequest = {
  name: string;
  phone: string;
  email?: string;
  productId?: string;
  message?: string;
  consent: boolean;
  /** Path of the page the form was sent from, included in the lead email. */
  source?: string;
};

export type FieldErrors = Partial<Record<keyof ContactRequest, string>>;

const productNamesEn: Partial<Record<Product["id"], string>> = {
  cardiaca: "Heart protection",
  "cuidados-intensivos": "Intensive care",
  cancer: "Cancer protection",
  accidentes: "Accident policy",
  "indemnizacion-hospitalaria": "Hospital indemnity",
  "aca-obamacare": "Obamacare (ACA)",
  "seguro-medico": "Health insurance",
  "seguro-privado": "Private health insurance",
  "vida-temporal": "Term life insurance",
  "vida-permanente": "Permanent life insurance",
  "gastos-finales": "Final expense protection",
};

export function optionsForLines(lines: readonly Product["line"][], locale: "es" | "en" = "es") {
  return [
    { value: "", label: locale === "en" ? "I’d like guidance" : "Prefiero que me orienten" },
    ...offeredProducts
      .filter((product) => lines.includes(product.line))
      .map((product) => ({
        value: product.id,
        label: locale === "en" ? (productNamesEn[product.id] ?? product.name) : product.name,
      })),
  ];
}

export const productOptions = optionsForLines(offeredLines);
export const productOptionsEn = optionsForLines(offeredLines, "en");

export const consentText =
  "Autorizo que un agente de seguros con licencia me contacte por teléfono, mensaje de texto o correo electrónico sobre estas coberturas. Puedo pedir que dejen de contactarme en cualquier momento.";

export const consentTextEn =
  "I authorize a licensed insurance agent to contact me by phone, text message, or email about these coverage options. I may ask to stop being contacted at any time.";

export const workConsentText =
  "Autorizo que el equipo de Agencia Villard me contacte por teléfono, mensaje de texto o correo electrónico sobre esta oportunidad de carrera. Puedo pedir que dejen de contactarme en cualquier momento.";

export const academyConsentText =
  "Autorizo que el equipo de Alleanza Academy me contacte por teléfono, mensaje de texto o correo electrónico sobre formación y requisitos de licencia. Puedo pedir que dejen de contactarme en cualquier momento.";

export function consentForContact({
  locale,
  page,
  formType,
  productLine,
}: {
  locale: "es" | "en";
  page: string;
  formType?: unknown;
  productLine?: unknown;
}) {
  if (formType === "work" || productLine === "work" || page === "/work" || page.startsWith("/work/")) {
    return workConsentText;
  }
  if (productLine === "academy" || page === "/academy" || page.startsWith("/academy/")) {
    return academyConsentText;
  }
  return locale === "en" ? consentTextEn : consentText;
}

/**
 * Hidden bot field. Do not name this `website`, `url`, or `email` — browsers
 * autofill those and would drop a real lead when the server treats a filled
 * honeypot as spam.
 */
export const honeypotFieldName = "company_fax_hp";

const phonePattern = /^[\d\s()+.-]{7,}$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Shared by the form and the API route so the browser and the server apply the
 * same rules — client-side validation is a convenience, not a trust boundary.
 */
export function validateContact(input: Partial<ContactRequest>, locale: "es" | "en" = "es"): FieldErrors {
  const en = locale === "en";
  const errors: FieldErrors = {};

  const name = input.name?.trim() ?? "";
  if (name.length < 2) errors.name = en ? "Enter your name." : "Escribe tu nombre.";
  else if (name.length > 120) errors.name = en ? "Your name is too long." : "El nombre es demasiado largo.";

  const phone = input.phone?.trim() ?? "";
  if (!phone) errors.phone = en ? "Enter a phone number where we can reach you." : "Escribe un teléfono donde podamos llamarte.";
  else if (!phonePattern.test(phone)) errors.phone = en ? "Check the phone number." : "Revisa el número de teléfono.";

  const email = input.email?.trim() ?? "";
  if (email && (email.length > 254 || !emailPattern.test(email))) errors.email = en ? "Check the email address." : "Revisa el correo electrónico.";

  const message = input.message?.trim() ?? "";
  if (message.length > 2000) errors.message = en ? "Your message is too long." : "El mensaje es demasiado largo.";

  if (input.productId && !offeredProducts.some((product) => product.id === input.productId)) {
    errors.productId = en ? "Choose a valid option." : "Selecciona una opción válida.";
  }

  if (!input.consent) errors.consent = en ? "We need your permission to contact you." : "Necesitamos tu autorización para contactarte.";

  return errors;
}
