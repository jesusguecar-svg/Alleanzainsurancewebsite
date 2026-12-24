import assert from "node:assert/strict";
import { test } from "node:test";
import { academyConsentText, consentForContact, workConsentText } from "@/lib/content/contact";
import { academyPage } from "@/lib/content/academy-page";
import { employersPage } from "@/lib/content/employers-page";
import { lifePage } from "@/lib/content/life-page";
import { offeredProducts } from "@/lib/content/products";
import type { SpokePage } from "@/lib/content/spoke-types";
import { workPage } from "@/lib/content/work-page";

const pages: SpokePage<string>[] = [lifePage, academyPage, workPage, employersPage];
const offeredIds = new Set(offeredProducts.map((product) => product.id));
const napLiteral = /Midcourt|75006|info@alleanzainsurance\.org|\+1\s*\(?\d{3}\)?[\s.-]*\d{3}[\s.-]*\d{4}|Lunes a viernes|Monday.Friday|\b9:00\b/;

function schemaText(page: SpokePage<string>) {
  return JSON.stringify(page.meta.schema);
}

test("spoke titles and descriptions stay within SEO limits", () => {
  for (const page of pages) {
    assert.ok(page.meta.title.length <= 60, `${page.id} title is ${page.meta.title.length} characters`);
    assert.ok(page.meta.description.length <= 155, `${page.id} description is ${page.meta.description.length} characters`);
  }
});

test("spoke JSON-LD names carry no agency or carrier brands", () => {
  for (const page of pages) {
    const raw = schemaText(page);
    assert.equal(/Villard|Globe Life/i.test(raw), false, `${page.id} schema leaked a third-party name: ${raw}`);
  }
});

test("explorer and offering service values exist on the contact form", () => {
  for (const page of pages) {
    const values = new Set(page.contact.service.options.map((option) => option.value));
    for (const option of page.explorer.options) {
      assert.ok(values.has(option.serviceValue), `${page.id} explorer ${option.id} serviceValue ${option.serviceValue} is not a form option`);
    }
    for (const item of page.offerings.items) {
      if (item.serviceValue) {
        assert.ok(values.has(item.serviceValue), `${page.id} offering ${item.id} serviceValue ${item.serviceValue} is not a form option`);
      }
    }
  }
});

test("offering anchors are unique and every explorer anchor matches one", () => {
  for (const page of pages) {
    const anchors = page.offerings.items.map((item) => item.anchorId);
    assert.equal(new Set(anchors).size, anchors.length, `${page.id} offering anchorIds are not unique`);
    const known = new Set(anchors);
    for (const option of page.explorer.options) {
      assert.ok(known.has(option.anchorId), `${page.id} explorer ${option.id} anchorId ${option.anchorId} has no offering`);
    }
  }
});

test("contact productIds are empty or accepted by /api/contacto", () => {
  for (const page of pages) {
    for (const option of page.contact.service.options) {
      assert.ok(
        option.productId === "" || offeredIds.has(option.productId as (typeof offeredProducts)[number]["id"]),
        `${page.id} option ${option.value} sends invalid productId ${JSON.stringify(option.productId)}`,
      );
    }
  }
});

test("spoke copy does not hardcode office NAP details", () => {
  for (const page of pages) {
    const raw = JSON.stringify(page);
    assert.equal(napLiteral.test(raw), false, `${page.id} hardcodes an office address, hours, phone, or inbox`);
  }
});

test("spoke forms report the expected form type and product line", () => {
  assert.equal(lifePage.contact.formType, "contact");
  assert.equal(lifePage.contact.productLine, "life");
  assert.equal(academyPage.contact.formType, "contact");
  assert.equal(academyPage.contact.productLine, "academy");
  assert.equal(workPage.contact.formType, "work");
  assert.equal(workPage.contact.productLine, "work");
  assert.equal(employersPage.contact.formType, "contact");
  assert.equal(employersPage.contact.productLine, "employer");
});

test("spoke consent matches the server text and omits coverage wording on /work and /academy", () => {
  for (const page of pages) {
    assert.equal(
      page.contact.consent,
      consentForContact({
        locale: page.locale,
        page: page.meta.path,
        formType: page.contact.formType,
        productLine: page.contact.productLine,
      }),
    );
  }
  assert.equal(workPage.contact.consent, workConsentText);
  assert.equal(academyPage.contact.consent, academyConsentText);
  assert.equal(/estas coberturas/i.test(workPage.contact.consent), false);
  assert.equal(/estas coberturas/i.test(academyPage.contact.consent), false);
  assert.equal(workPage.leadership.portrait?.src, "/agents/cynthia-villard.jpg");
});
