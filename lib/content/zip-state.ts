/**
 * State (FIPS code, as in components/health/us-states.json) for a ZIP code, from the USPS three-digit
 * prefix. The health form asks only for the ZIP; the state routes the lead to a licensed agent and goes
 * to the lead ledger. A few border ZIPs are delivered from the neighboring state, so the agent confirms
 * the address. DC, territories and military prefixes are not in the state list and return undefined.
 */
const prefixRanges: readonly (readonly [from: number, to: number, fips: string])[] = [
  [5, 5, "36"], [10, 27, "25"], [28, 29, "44"], [30, 38, "33"], [39, 49, "23"], [50, 54, "50"], [55, 55, "25"], [56, 59, "50"],
  [60, 69, "09"], [70, 89, "34"], [100, 149, "36"], [150, 196, "42"], [197, 199, "10"], [201, 201, "51"], [206, 219, "24"],
  [220, 246, "51"], [247, 268, "54"], [270, 289, "37"], [290, 299, "45"], [300, 319, "13"], [320, 339, "12"], [341, 349, "12"],
  [350, 369, "01"], [370, 385, "47"], [386, 397, "28"], [398, 399, "13"], [400, 427, "21"], [430, 459, "39"], [460, 479, "18"],
  [480, 499, "26"], [500, 528, "19"], [530, 549, "55"], [550, 567, "27"], [570, 577, "46"], [580, 588, "38"], [590, 599, "30"],
  [600, 629, "17"], [630, 658, "29"], [660, 679, "20"], [680, 693, "31"], [700, 714, "22"], [716, 729, "05"], [730, 732, "40"],
  [733, 733, "48"], [734, 749, "40"], [750, 799, "48"], [800, 816, "08"], [820, 831, "56"], [832, 838, "16"], [840, 847, "49"],
  [850, 865, "04"], [870, 884, "35"], [885, 885, "48"], [889, 898, "32"], [900, 961, "06"], [967, 968, "15"], [970, 979, "41"],
  [980, 994, "53"], [995, 999, "02"],
];

export function stateForZip(zip: string): string | undefined {
  if (!/^\d{5}$/.test(zip)) return undefined;
  const prefix = Number(zip.slice(0, 3));
  return prefixRanges.find(([from, to]) => prefix >= from && prefix <= to)?.[2];
}
