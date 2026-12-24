import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { quoteUrl } from "@/lib/config/quote";

test("the quote link is the agent's own marketing link, with its agent ID and campaign tags", () => {
  assert.equal(quoteUrl, "https://www.healthsherpa.com/?_agent_id=jesus-guerra-cardozo&utm_campaign=health_insurance&utm_source=alleanzainsurance.org&utm_medium=referral");
});

test("every HealthSherpa button uses the shared link", () => {
  for (const file of ["components/health/AlleanzaComparePlaceholder.tsx", "components/guides/GuideLinks.tsx"]) {
    const source = readFileSync(file, "utf8");
    assert.match(source, /href=\{quoteUrl\}/, file);
    assert.doesNotMatch(source, /healthsherpa\.com/, file);
  }
});
