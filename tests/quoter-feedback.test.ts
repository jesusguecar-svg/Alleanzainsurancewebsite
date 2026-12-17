import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "@/app/api/cotizador/feedback/route";

test("feedback validates the calling service and delivers only to the support inbox", async (t) => {
  process.env.QUOTER_FEEDBACK_SECRET = "fixture-feedback";
  process.env.RESEND_API_KEY = "fixture-resend";
  process.env.CONTACT_FROM = "notifications@forms.alleanzainsurance.org";
  process.env.RESEND_SENDING_DOMAIN = "forms.alleanzainsurance.org";
  const payload = { email: "agent@example.org", reference: "abcd".repeat(8), category: "pdf", message: "The PDF is missing a page." };
  const request = (body: unknown, token = "fixture-feedback") => new Request("https://example.org/api/cotizador/feedback", {
    method: "POST", headers: { authorization: `Bearer ${token}` }, body: JSON.stringify(body),
  });
  const send = t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    const sent = JSON.parse(init.body as string);
    assert.deepEqual(sent.to, ["info@alleanzainsurance.org"]);
    assert.equal(sent.reply_to, payload.email);
    assert.match(sent.subject, /Propuestas y PDF/);
    assert.ok(sent.text.includes(payload.message));
    assert.equal(new Headers(init.headers).get("Idempotency-Key"), `cotizador-feedback/${payload.reference}`);
    return Response.json({ id: "test" });
  });
  assert.equal((await POST(request(payload, "wrong"))).status, 401);
  for (const body of [null, { ...payload, message: "   " }, { ...payload, category: "unknown" }, { ...payload, email: "a@b.org, outsider@example.org" }]) {
    assert.equal((await POST(request(body))).status, 422);
  }
  assert.equal(send.mock.callCount(), 0);
  assert.equal((await POST(request({ ...payload, to: "outsider@example.org" }))).status, 204);
  assert.equal(send.mock.callCount(), 1);
  send.mock.mockImplementation(async () => new Response(null, { status: 503 }));
  assert.equal((await POST(request(payload))).status, 502);
});
