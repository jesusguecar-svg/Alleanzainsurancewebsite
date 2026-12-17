import { timingSafeEqual } from "node:crypto";
import { leadInbox } from "@/lib/config/contact";
import { senderFor, sendEmail } from "@/lib/server/email";

const categories = new Map([
  ["technical", "Error técnico"], ["quotes", "Cotizaciones y primas"],
  ["pdf", "Propuestas y PDF"], ["access", "Cuenta y conectores"],
  ["suggestion", "Sugerencia de mejora"], ["other", "Otra consulta"],
]);

export async function POST(request: Request) {
  const secret = process.env.QUOTER_FEEDBACK_SECRET;
  if (!secret) return new Response(null, { status: 503 });
  const expected = Buffer.from(`Bearer ${secret}`);
  const supplied = Buffer.from(request.headers.get("authorization") ?? "");
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) {
    return new Response(null, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const category = categories.get(body?.category);
  const message = typeof body?.message === "string" ? body.message.trim() : "";
  if (!category || message.length < 10 || message.length > 3000 ||
      typeof body.reference !== "string" || !/^[a-f0-9]{32}$/.test(body.reference) ||
      typeof body.email !== "string" || body.email.length > 254 || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(body.email)) {
    return new Response(null, { status: 422 });
  }

  const from = senderFor("contact");
  if (!from) return new Response(null, { status: 503 });
  const reference = body.reference.slice(0, 12).toUpperCase();
  const accepted = await sendEmail({
    from, to: [leadInbox], replyTo: body.email,
    subject: `[Cotizador] ${category} · ${reference}`,
    text: `Consulta del cotizador\nReferencia: ${reference}\nMotivo: ${category}\nCorreo del agente: ${body.email}\n\n${message}`,
    idempotencyKey: `cotizador-feedback/${body.reference}`,
  });
  return new Response(null, { status: accepted ? 204 : 502 });
}
