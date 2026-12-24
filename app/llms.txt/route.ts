import { legalName, officeAddressLines, officeHoursEn, primaryPhone, whatsappPhone, whatsappUrl } from "@/lib/config/contact";
import { activePortalRoutes, companyRoutes, legalRoutes } from "@/lib/config/routes";
import { isProductionDeploy, siteUrl } from "@/lib/config/site";
import { agents } from "@/lib/content/agents";
import { guideIndexPath, guidePath, guides } from "@/lib/content/guides";
import { acaAgentCertification, licensingStatement } from "@/lib/content/health";
import { openEnrollmentCopy, openEnrollmentDates, serverOpenEnrollmentPhase } from "@/lib/content/open-enrollment";

/**
 * Machine-readable overview for Answer Engines (ChatGPT Search, Perplexity, Claude Search, etc.).
 * Generated strictly from verified config and published guide entries so it never drifts or
 * exposes unpublished drafts in production. Revalidated hourly so enrollment-phase copy expires
 * automatically once Open Enrollment ends.
 */
export const revalidate = 3600;

export function GET() {
  const phase = serverOpenEnrollmentPhase();
  const enrollmentLines =
    phase === "january" || phase === "february"
      ? [
          `- Open Enrollment window: ${openEnrollmentDates.start} to ${openEnrollmentDates.end}`,
          `- Current message (ES): ${openEnrollmentCopy.es[phase].message}`,
          `- Current message (EN): ${openEnrollmentCopy.en[phase].message}`,
          "- Note: Coverage starts once the first premium is paid directly to the insurer by its deadline. State-run marketplaces may have different dates.",
        ]
      : [
          `- 2027 Open Enrollment window: ${openEnrollmentDates.start} to ${openEnrollmentDates.end}`,
          "- Outside Open Enrollment, Marketplace coverage generally requires a qualifying life event for a Special Enrollment Period (or confirm current dates on HealthCare.gov / your state marketplace).",
        ];
  const lines: string[] = [
    `# ${legalName}`,
    "",
    `> Independent insurance agency based in Carrollton, Texas, guiding individuals, families, and employers in Spanish and English across ACA Marketplace health insurance, private and supplemental health coverage, life insurance, and voluntary employee benefits.`,
    "",
    "## Verified Agency Information",
    `- Legal name: ${legalName}`,
    `- Canonical site: ${siteUrl}`,
    `- Office: ${officeAddressLines.join(", ")}`,
    `- Hours: ${officeHoursEn.map((entry) => `${entry.days}: ${entry.hours}`).join("; ")}`,
    `- Phone: ${primaryPhone.label} (${primaryPhone.href})`,
    `- WhatsApp: ${whatsappPhone.label} (${whatsappUrl()})`,
    `- Licensing: ${licensingStatement.en}`,
    `- ACA certification: ${acaAgentCertification.en}`,
    "",
    "## 2027 ACA Marketplace Open Enrollment (HealthCare.gov states, including Texas)",
    ...enrollmentLines,
    "",
    "## Core Pages",
    `- Home (ES): ${siteUrl}/`,
    `- Health / Obamacare (ES): ${siteUrl}/health`,
    `- Health / Obamacare (EN): ${siteUrl}/en/health`,
    ...activePortalRoutes
      .filter((route) => !route.external && route.id !== "health")
      .map((route) => `- ${route.title}: ${siteUrl}${route.href}`),
    ...companyRoutes.flatMap((route) => [
      `- ${route.label} (ES): ${siteUrl}${route.href}`,
      `- ${route.labelEn} (EN): ${siteUrl}${route.hrefEn}`,
    ]),
    ...legalRoutes.flatMap((route) => [
      `- ${route.label} (ES): ${siteUrl}${route.href}`,
      `- ${route.labelEn} (EN): ${siteUrl}${route.hrefEn}`,
    ]),
    "",
    "## Licensed Agents",
    `- Directory (ES): ${siteUrl}/agentes`,
    `- Directory (EN): ${siteUrl}/en/agents`,
    ...agents.flatMap((agent) => [
      `- ${agent.fullName} (ES): ${siteUrl}/agentes/${agent.slug}`,
      `- ${agent.fullName} (EN): ${siteUrl}/en/agents/${agent.slug}`,
    ]),
  ];

  if (guides.length) {
    lines.push(
      "",
      "## Educational Guides (Bilingual ES/EN, Source-Cited)",
      `- All guides (ES): ${siteUrl}${guideIndexPath.es}`,
      `- All guides (EN): ${siteUrl}${guideIndexPath.en}`,
    );
    for (const guide of guides) {
      lines.push(
        `- [ES] ${guide.es.h1} (updated ${guide.updatedDate}): ${siteUrl}${guidePath(guide, "es")} — ${guide.es.summary}`,
        `- [EN] ${guide.en.h1} (updated ${guide.updatedDate}): ${siteUrl}${guidePath(guide, "en")} — ${guide.en.summary}`,
      );
    }
  }

  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "content-type": "text/markdown; charset=utf-8",
      "cache-control": "public, max-age=3600",
      ...(isProductionDeploy ? {} : { "x-robots-tag": "noindex" }),
    },
  });
}
