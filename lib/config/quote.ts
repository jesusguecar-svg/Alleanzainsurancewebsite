/**
 * The agent's HealthSherpa marketing link (supplied by management, 2026-12-24). Visitors see plans and
 * prices and can enroll there; HealthSherpa applies the NPN of this agent account. Changing the agent ID
 * breaks attribution, so confirm any change in the HealthSherpa account's Marketing page first.
 */
const quoteBase = "https://www.healthsherpa.com/?_agent_id=jesus-guerra-cardozo";

/** `placement` is a fixed name from code (utm_content), never anything about the visitor. */
export function quoteUrl(placement: "health_hero" | "guide_top") {
  return `${quoteBase}&utm_source=alleanza_web&utm_medium=referral&utm_campaign=oe2027_aca&utm_content=${placement}`;
}

export const quoteCopy = {
  es: { label: "Ver planes y precios", note: "Cotizas en HealthSherpa, con Jesús Guerra como tu agente. La página abre en inglés; elige “Español” arriba.", newTab: "(se abre en una pestaña nueva)" },
  en: { label: "See plans and prices", note: "You get quotes on HealthSherpa, with Jesús Guerra as your agent.", newTab: "(opens in a new tab)" },
} as const;
