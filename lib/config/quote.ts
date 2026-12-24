/**
 * The agent's HealthSherpa marketing link, with its campaign tags, exactly as supplied by management
 * (2026-12-24). Visitors see plans and prices and can enroll there; HealthSherpa applies the NPN of this
 * agent account. Changing the agent ID breaks attribution, so confirm any change in the HealthSherpa
 * account's Marketing page first. Which button was clicked is measured on our side (data-cta).
 */
export const quoteUrl =
  "https://www.healthsherpa.com/?_agent_id=jesus-guerra-cardozo&utm_campaign=health_insurance&utm_source=alleanzainsurance.org&utm_medium=referral";

export const quoteCopy = {
  es: { label: "Ver planes y precios", note: "Cotizas en HealthSherpa, con Jesús Guerra como tu agente. La página abre en inglés; elige “Español” arriba.", newTab: "(se abre en una pestaña nueva)" },
  en: { label: "See plans and prices", note: "You get quotes on HealthSherpa, with Jesús Guerra as your agent.", newTab: "(opens in a new tab)" },
} as const;
