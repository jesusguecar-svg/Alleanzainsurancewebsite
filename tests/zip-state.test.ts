import assert from "node:assert/strict";
import { test } from "node:test";
import states from "@/components/health/us-states.json";
import { stateForZip } from "@/lib/content/zip-state";

test("known ZIP codes map to their state", () => {
  const known: Record<string, string> = {
    "75006": "48", "79901": "48", "88510": "48", "33101": "12", "32801": "12", "34102": "12", "30301": "13", "39901": "13", "43004": "39", "84101": "49",
    "10001": "36", "90210": "06", "60601": "17", "02108": "25", "06101": "09", "07030": "34", "20850": "24", "20101": "51", "99501": "02", "96813": "15",
    "73301": "48", "73102": "40", "74101": "40", "89101": "32", "87101": "35", "85001": "04", "63101": "29", "66101": "20", "37201": "47", "38601": "28",
  };
  for (const [zip, state] of Object.entries(known)) assert.equal(stateForZip(zip), state, zip);
});

test("every state in the form's list is reachable, and nothing else is returned", () => {
  const found = new Set<string>();
  for (let prefix = 0; prefix < 1000; prefix++) { const state = stateForZip(`${String(prefix).padStart(3, "0")}01`); if (state) found.add(state); }
  assert.deepEqual([...found].sort(), states.map(({ id }) => id).sort());
});

test("DC, territories, military and malformed ZIPs have no state", () => {
  for (const zip of ["20001", "00901", "96910", "09001", "34001", "7500", "75006-1234", "abcde", ""]) assert.equal(stateForZip(zip), undefined, zip);
});
