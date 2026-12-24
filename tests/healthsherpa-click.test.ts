import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { quoteUrl } from "@/lib/config/quote";

/** Just enough DOM for the delegated click listener. */
class FakeAnchor {
  dataset: Record<string, string>;
  private href: string;
  constructor(href: string, dataset: Record<string, string> = {}) { this.href = href; this.dataset = dataset; }
  closest(selector: string) {
    if (selector === "a[href]") return this;
    if (selector === "[data-cta-location]") return { dataset: { ctaLocation: "guide_top" } };
    return null;
  }
  getAttribute() { return this.href; }
}
const listeners = new Set<(event: unknown) => void>();
const store = new Map<string, string>();
const fakeWindow: Record<string, unknown> = {
  location: { pathname: "/health/marketplace-texas-2027", hostname: "alleanzainsurance.org", origin: "https://alleanzainsurance.org", href: "https://alleanzainsurance.org/health/marketplace-texas-2027?utm_source=google&email=a%40b.co" },
  localStorage: { getItem: (key: string) => store.get(key) ?? null, setItem: (key: string, value: string) => store.set(key, value), removeItem: (key: string) => store.delete(key) },
};
Object.assign(globalThis, {
  window: fakeWindow, HTMLAnchorElement: FakeAnchor,
  document: { cookie: "", referrer: "", addEventListener: (_: string, fn: (event: unknown) => void) => listeners.add(fn), removeEventListener: (_: string, fn: (event: unknown) => void) => listeners.delete(fn) },
});
const { installClickTracking } = await import("@/lib/analytics/clicks");
const { saveConsent } = await import("@/lib/analytics/consent");

type Entry = Record<string, unknown> & { event?: string };
const events = () => ((fakeWindow.dataLayer ?? []) as Entry[]).filter((entry) => typeof entry.event === "string");
function click(link: FakeAnchor) {
  let prevented = false;
  for (const listener of listeners) listener({ target: link, preventDefault: () => { prevented = true; } });
  return prevented;
}
const quoteLink = () => new FakeAnchor(quoteUrl, { cta: "guide_quote_online", productLine: "health" });
installClickTracking();

beforeEach(() => { fakeWindow.dataLayer = []; });

test("no analytics consent: a HealthSherpa click records nothing", () => {
  click(quoteLink());
  saveConsent({ analytics: false });
  fakeWindow.dataLayer = [];
  click(quoteLink());
  assert.deepEqual(events(), []);
});

test("with consent: exactly one healthsherpa_click, no cta_click, and the link is not blocked", () => {
  saveConsent({ analytics: true });
  assert.equal(click(quoteLink()), false);
  assert.deepEqual(events().map(({ event }) => event), ["healthsherpa_click"]);
  const sent = Object.fromEntries(Object.entries(events()[0]).filter(([, value]) => value !== undefined));
  assert.deepEqual(sent, {
    event: "healthsherpa_click", cta_name: "guide_quote_online", cta_location: "guide_top", product_line: "health", language: "es",
    page_path: "/health/marketplace-texas-2027", page_location: "https://alleanzainsurance.org/health/marketplace-texas-2027",
  });
  assert.doesNotMatch(JSON.stringify(sent), /healthsherpa\.com|_agent_id|utm_|\?|email/);
});

test("other links are unchanged: outbound links are not captured, CTAs still send cta_click", () => {
  saveConsent({ analytics: true });
  click(new FakeAnchor("https://www.healthcare.gov/"));
  click(new FakeAnchor("https://www.healthsherpa.com/?_agent_id=someone-else"));
  assert.deepEqual(events(), []);
  click(new FakeAnchor("#contacto", { cta: "guide_agent" }));
  assert.deepEqual(events().map(({ event }) => event), ["cta_click"]);
});
