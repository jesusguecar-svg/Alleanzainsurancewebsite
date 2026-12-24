import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { quoteUrl } from "@/lib/config/quote";

test("the quote link keeps the agent ID on every placement, which credits the enrollment", () => {
  for (const placement of ["health_hero", "guide_top"] as const) {
    const url = new URL(quoteUrl(placement));
    assert.equal(url.origin, "https://www.healthsherpa.com");
    assert.equal(url.searchParams.get("_agent_id"), "jesus-guerra-cardozo");
    assert.equal(url.searchParams.get("utm_content"), placement);
  }
});

test("no other file hardcodes a HealthSherpa link", () => {
  for (const file of ["components/health/AlleanzaComparePlaceholder.tsx", "components/guides/GuideLinks.tsx"]) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /quoteUrl\("/, file);
    assert.doesNotMatch(source, /healthsherpa\.com/, file);
  }
});
