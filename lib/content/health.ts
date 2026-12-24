import { leadInbox, officeAddressLines } from "@/lib/config/contact";
import { stateForZip } from "./zip-state";

export const healthEmail = leadInbox;

// Office locations supplied by the business on 2026-09-24. Management decision of 2026-10-28:
// Carrollton is the only confirmed physical office; the other cities are service areas
// (presence / markets served), not office addresses. Only entries with an address are offices.
export const healthOffices = [
  { city: "Houston", state: "Texas", stateId: "48", coordinates: [-95.3698, 29.7604] },
  {
    city: "Dallas",
    state: "Texas",
    stateId: "48",
    coordinates: [-96.8408701, 32.9629058],
    addressLine: officeAddressLines[0],
    localityLine: officeAddressLines[1],
    mapUrl: "https://www.google.com/maps/place/Globe+Life+Family+Heritage+Division:+Villard+Agency/@32.9629058,-96.8434504,17z/data=!3m1!4b1!4m6!3m5!1s0x864c27f8e100b355:0x8ff33e26608d6b39!8m2!3d32.9629058!4d-96.8408701!16s%2Fg%2F11xcs5swz_?entry=ttu",
  },
  { city: "El Paso", state: "Texas", stateId: "48", coordinates: [-106.485, 31.7619] },
  { city: "Atlanta", state: "Georgia", stateId: "13", coordinates: [-84.388, 33.749] },
  { city: "Miami", state: "Florida", stateId: "12", coordinates: [-80.1918, 25.7617] },
  { city: "Orlando", state: "Florida", stateId: "12", coordinates: [-81.3792, 28.5383] },
  { city: "Columbus", state: "Ohio", stateId: "39", coordinates: [-82.9988, 39.9612] },
  // State-level reference, not a fabricated city or street address.
  { city: "Utah", state: "Utah", stateId: "49", coordinates: [-111.6, 39.3] },
] as const;

/**
 * Marketplace (ACA) agent registration statement. Management confirmed on 2026-10-28 that the
 * agents assigned to ACA enrollments hold the CMS registration and certification for plan year
 * 2027. Scoped to those agents on purpose; use this exact text wherever the claim appears.
 */
export const acaAgentCertification = {
  es: "Los agentes que atienden inscripciones del Marketplace cuentan con el registro y certificación correspondientes para el año de cobertura 2027.",
  en: "Agents who handle Marketplace enrollments hold the corresponding registration and certification for the 2027 coverage year.",
} as const;

/**
 * Licensing statement for consumer-facing copy (final management decision, 2026-10-28). The site
 * does not publish individual NPN or state-license details; requests, including ACA enrollments,
 * are routed operationally to an agent licensed for the consumer's state and product.
 */
export const licensingStatement = {
  es: "Contamos con agentes debidamente licenciados según el estado y el producto. Las solicitudes se asignan de acuerdo con la licencia y disponibilidad aplicables.",
  en: "We work with appropriately licensed agents based on the state and product. Requests are assigned according to applicable licensing and availability.",
} as const;

export const healthServices = [
  { id: "aca", title: "ACA / Obamacare", short: "Tu salud, con un plan.", description: "Te acompañamos a comparar planes del Mercado de Seguros Médicos y revisar si calificas para ayuda con el costo de tu cobertura.", details: ["Revisión de médicos y medicamentos", "Deducibles y costos explicados", "Orientación para tu inscripción"], icon: "heart" },
  { id: "private", title: "Seguro médico privado", short: "Más opciones. Tu decisión.", description: "Exploramos alternativas fuera del Marketplace según lo que necesitas, tu presupuesto y los planes disponibles en tu estado.", details: ["Comparación de redes y beneficios", "Claridad sobre límites y exclusiones", "Asesoría para elegir con confianza"], icon: "shield" },
  { id: "dental", title: "Dental y visión", short: "Sonríe. Mira hacia adelante.", description: "Cuida los detalles que hacen mejor tu día. Te ayudamos a encontrar opciones para tu salud dental y el cuidado de tu vista.", details: ["Opciones de atención preventiva", "Planes dentales y de visión", "Revisión de red y períodos de espera"], icon: "eye" },
  { id: "supplemental", title: "Protección complementaria", short: "Un respaldo extra para ti.", description: "Un accidente o una enfermedad pueden cambiar tus planes. Conoce las coberturas que pueden brindarte beneficios económicos ante un evento cubierto.", details: ["Accidentes y cáncer", "Derrame cerebral (stroke)", "Indemnización hospitalaria"], icon: "plus" },
  { id: "discount", title: "Plan de Descuento", short: "Descuentos para tu cuidado.", description: "Explora descuentos en servicios con proveedores participantes. Un plan de descuento no es un seguro médico ni lo sustituye.", details: ["Proveedores participantes", "Servicios y descuentos incluidos", "Cuotas y condiciones de la membresía"], icon: "badge-percent" },
] as const;

export const healthServicesEn = [
  { id: "aca", title: "ACA / Obamacare", short: "Your health, with a plan.", description: "We help you compare Health Insurance Marketplace plans and determine whether you may qualify for financial help with the cost of coverage.", details: ["Review of doctors and prescriptions", "Deductibles and costs explained", "Enrollment guidance"], icon: "heart" },
  { id: "private", title: "Private health insurance", short: "More options. Your decision.", description: "We explore alternatives outside the Marketplace based on your needs, budget, and the plans available in your state.", details: ["Comparison of networks and benefits", "Clear limits and exclusions", "Guidance to choose with confidence"], icon: "shield" },
  { id: "dental", title: "Dental and vision", short: "Smile. Look ahead.", description: "Take care of the details that make every day better. We help you find options for dental health and vision care.", details: ["Preventive care options", "Dental and vision plans", "Network and waiting-period review"], icon: "eye" },
  { id: "supplemental", title: "Supplemental protection", short: "Extra support for you.", description: "An accident or illness can change your plans. Explore coverage that may provide financial benefits after a covered event.", details: ["Accidents and cancer", "Stroke", "Hospital indemnity"], icon: "plus" },
  { id: "discount", title: "Discount Plan", short: "Savings for your care.", description: "Explore discounts on services with participating providers. A discount plan is not health insurance and does not replace it.", details: ["Participating providers", "Included services and discounts", "Membership fees and terms"], icon: "badge-percent" },
] as const;

/**
 * Medicare is hidden from the public site (management decision, 2026-10-28) until a dedicated
 * compliance review is complete (CMS TPMO disclaimer, agent certification). The copy is kept
 * here so it can be restored; nothing imports it, and the lead API rejects "medicare".
 */
export const hiddenMedicareService = {
  es: { id: "medicare", title: "Medicare", short: "Entiende tu siguiente paso.", description: "Conoce las opciones de Medicare y qué revisar sobre inscripción, médicos y medicamentos según tu situación.", details: ["Opciones de cobertura de Medicare", "Médicos y medicamentos", "Requisitos y períodos de inscripción"], icon: "id-card" },
  en: { id: "medicare", title: "Medicare", short: "Understand your next step.", description: "Learn about Medicare options and what to review about enrollment, doctors, and prescriptions for your situation.", details: ["Medicare coverage options", "Doctors and prescriptions", "Eligibility and enrollment periods"], icon: "id-card" },
} as const;

export type HealthServiceId = typeof healthServices[number]["id"];
/** `email` is empty when the visitor leaves it out. `zip` is empty only for pages cached before the form asked for it. */
export type HealthLead = { name: string; email: string; phone: string; zip: string; state: string; service: string; consent: boolean; locale: "es" | "en"; company_fax_hp?: string };

export function validateHealthLead(value: unknown): { lead?: HealthLead; error?: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return { error: "Revisa los datos de tu solicitud." };
  const v = value as Record<string, unknown>;
  const locale: "es" | "en" = v.locale === "en" ? "en" : "es";
  const message = (es: string, en: string) => locale === "en" ? en : es;
  const text = { email: "", zip: "", state: "", ...v } as Record<string, unknown>;
  for (const key of ["name", "email", "phone", "zip", "state", "service"]) {
    if (typeof text[key] !== "string" || (text[key] as string).length > 180) return { error: message("Revisa los datos de tu solicitud.", "Please review your request details.") };
  }
  const zip = (text.zip as string).trim();
  // The ZIP decides the state. Pages cached before the ZIP field still send the state itself.
  const state = zip ? stateForZip(zip) : (text.state as string);
  const lead = { name: (v.name as string).trim(), email: (text.email as string).trim(), phone: (v.phone as string).trim(), zip, state: state ?? "", service: v.service as string, consent: v.consent === true, locale };
  if (lead.name.length < 2) return { error: message("Escribe tu nombre completo.", "Enter your full name.") };
  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email)) return { error: message("Revisa tu correo electrónico.", "Check your email address.") };
  if (!/^[\d\s()+.-]{7,30}$/.test(lead.phone) || lead.phone.replace(/\D/g, "").length < 7) return { error: message("Revisa tu teléfono.", "Check your phone number.") };
  if (!/^\d{2}$/.test(lead.state)) return { error: message("Revisa tu código postal de 5 dígitos.", "Check your 5-digit ZIP code.") };
  if (!["guidance", "review"].includes(lead.service) && !healthServices.some(s => s.id === lead.service)) return { error: message("Selecciona una cobertura.", "Select a coverage option.") };
  if (!lead.consent) return { error: message("Necesitamos tu autorización para contactarte.", "We need your permission to contact you.") };
  if (v.company_fax_hp) return { error: message("No pudimos procesar esta solicitud.", "We could not process this request.") };
  return { lead };
}
