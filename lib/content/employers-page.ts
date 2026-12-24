import { consentTextEn } from "./contact";
import type { SpokePage } from "./spoke-types";

export type EmployerBenefitId = "accident" | "hospital" | "critical-illness" | "life";

/**
 * /employers. Voluntary supplemental benefits. Compliance item #6 (licensing and appointments for
 * worksite benefits in the states marketed to) is still open: keep the state and carrier limits.
 */
export const employersPage: SpokePage<EmployerBenefitId> = {
  id: "employers",
  locale: "en",
  meta: {
    path: "/employers",
    title: "Voluntary Employee Benefits | Alleanza for Employers",
    description:
      "Voluntary accident, hospital, critical illness, and life benefits, with clear employee education in English and Spanish. Request a consultation.",
    keywords: [
      "voluntary employee benefits",
      "supplemental insurance for employees",
      "worksite benefits",
      "bilingual benefits enrollment",
      "employee benefits in Spanish",
    ],
    openGraph: {
      title: "Voluntary benefits your employees can understand",
      description: "Supplemental coverage options, explained to your workforce in clear English and Spanish.",
    },
    schema: {
      name: "Voluntary Employee Benefits | Alleanza for Employers",
      description:
        "Voluntary accident, hospital, critical illness, and life benefits, with clear employee education in English and Spanish. Request a consultation.",
      breadcrumb: "Employers",
    },
  },
  nav: {
    links: [
      { label: "Explore", href: "#compare" },
      { label: "Coverage", href: "#coverage" },
      { label: "How it works", href: "#how-it-works" },
      { label: "Learn", href: "#learn" },
      { label: "Questions", href: "#questions" },
    ],
    cta: { label: "Request a consultation", href: "#contacto" },
  },
  whatsapp: {
    defaultMessage: "Hello, I would like to discuss voluntary employee benefits with Alleanza Insurance Corp.",
    topicMessage: "Hello, I would like to discuss {topic} for our employees with Alleanza Insurance Corp.",
  },
  hero: {
    headline: "Voluntary benefits your employees can understand, in English and Spanish",
    lead: "Offer accident, hospital indemnity, critical illness, and life coverage as voluntary options. We help your team plan the rollout and help employees understand what each policy does and does not cover.",
    ctas: [
      { kind: "link", label: "Request a consultation", href: "#contacto", variant: "primary", cta: "employers_hero_consultation" },
      { kind: "whatsapp", label: "WhatsApp", variant: "secondary", cta: "employers_hero_whatsapp" },
      { kind: "link", label: "Explore coverage", href: "#compare", variant: "text", cta: "employers_hero_explore" },
    ],
    trust: ["Independent agency", "Employee education in English and Spanish", "Agents licensed for your state and product"],
    disclaimer:
      "Alleanza Insurance Corp. is an independent agency. Policies are issued by the applicable insurance companies and are subject to availability, eligibility, exclusions, and terms.",
  },
  explorer: {
    id: "compare",
    heading: "Which benefit do you want to review?",
    lead: "Pick an option to see where it fits and what to consider before you offer it.",
    legend: "Voluntary benefit",
    fitsLabel: "Where it fits for your workforce",
    knowLabel: "What to consider",
    primaryLabel: "Review with an advisor",
    whatsappLabel: "WhatsApp",
    detailLabel: "See what we review",
    options: [
      {
        id: "accident",
        title: "Accident",
        description: "Benefits that may help with expenses after a covered accidental injury.",
        fits: "Teams with physical work, active families, or employees concerned about out-of-pocket costs after an injury.",
        know: [
          "It complements major medical coverage and does not replace it.",
          "It is not workers’ compensation. Whether on-the-job injuries are covered depends on the policy.",
          "Benefits are paid only for the injuries and services listed in the policy.",
        ],
        whatsappTopic: "voluntary accident coverage",
        serviceValue: "accident",
        anchorId: "benefit-accident",
      },
      {
        id: "hospital",
        title: "Hospital indemnity",
        description: "Fixed benefits for covered hospital events, subject to the policy’s terms.",
        fits: "Workforces whose medical plan leaves employees with a deductible or other costs when they are hospitalized.",
        know: [
          "It pays a fixed amount for covered events, not the full hospital bill.",
          "Waiting periods, benefit limits, and pre-existing condition provisions may apply.",
          "Participation is voluntary. Eligibility and payroll setup depend on the carrier and state.",
        ],
        whatsappTopic: "voluntary hospital indemnity coverage",
        serviceValue: "hospital",
        anchorId: "benefit-hospital",
      },
      {
        id: "critical-illness",
        title: "Critical illness",
        description: "Benefits designed for covered diagnoses such as cancer, heart attack, or stroke.",
        fits: "Employees who want a financial cushion if a serious diagnosis disrupts work and household expenses.",
        know: [
          "Only the conditions defined in the policy are covered, and the definitions matter.",
          "Health questions, waiting periods, and exclusions may apply.",
          "It does not replace major medical or disability coverage.",
        ],
        whatsappTopic: "voluntary critical illness coverage",
        serviceValue: "critical-illness",
        anchorId: "benefit-critical-illness",
      },
      {
        id: "life",
        title: "Life insurance",
        description: "Options that can help employees protect the people who depend on them.",
        fits: "Employees with dependents, a mortgage, or shared debts, including those with little or no life coverage today.",
        know: [
          "Amounts and approval may depend on age, health questions, and the carrier’s rules.",
          "Whether an employee can keep coverage after leaving depends on the policy.",
          "Employees need to name beneficiaries and keep them current.",
        ],
        whatsappTopic: "voluntary life insurance",
        serviceValue: "life",
        anchorId: "benefit-life",
      },
    ],
    footnote: "An educational guide, not a quote or an offer of coverage. Options vary by state, carrier, and group.",
  },
  offerings: {
    id: "coverage",
    heading: "Coverage we review with your team",
    rowCtaLabel: "Ask about it",
    items: [
      {
        id: "accident",
        anchorId: "benefit-accident",
        title: "Accident",
        description: "May pay a benefit after a covered accidental injury, according to the policy’s schedule.",
        details: ["Covered injuries and services", "On-the-job and off-the-job provisions", "Options for spouses and children"],
        note: "Accident coverage does not replace workers’ compensation or major medical insurance.",
        serviceValue: "accident",
      },
      {
        id: "hospital",
        anchorId: "benefit-hospital",
        title: "Hospital indemnity",
        description: "May pay a fixed benefit for a covered admission or stay, whatever the hospital charges.",
        details: ["What counts as a covered admission", "Daily and annual limits", "Waiting periods and exclusions"],
        note: "Hospital indemnity is limited, fixed-benefit coverage. It is not comprehensive health insurance.",
        serviceValue: "hospital",
      },
      {
        id: "critical-illness",
        anchorId: "benefit-critical-illness",
        title: "Critical illness",
        description: "May pay a benefit after a covered diagnosis that meets the policy’s definition.",
        details: ["Covered conditions and definitions", "Health questions and waiting periods", "Rules for recurring or additional diagnoses"],
        note: "A diagnosis that falls outside the policy’s definition may not be paid.",
        serviceValue: "critical-illness",
      },
      {
        id: "life",
        anchorId: "benefit-life",
        title: "Life insurance",
        description: "May pay a death benefit to the people an employee names, subject to the policy.",
        details: ["Term and permanent options, where available", "Eligibility and evidence of insurability", "Continuation options after employment ends"],
        note: "Coverage is not guaranteed. The carrier reviews eligibility and issues the policy.",
        serviceValue: "life",
      },
    ],
    footnote:
      "Product availability, features, and eligibility vary by state, carrier, and group. The policy and certificate govern coverage. Supplemental benefits do not replace major medical insurance.",
  },
  process: {
    id: "how-it-works",
    heading: "How it works",
    steps: [
      { title: "Understand your workforce and goals", text: "We learn about your team, locations, languages, existing benefits, and enrollment timing." },
      { title: "Structure eligible voluntary options", text: "A licensed agent explains which options are available, their limits, and what payroll setup would involve." },
      { title: "Educate employees in English and Spanish", text: "We explain the options in plain language so each person can decide whether to participate." },
      { title: "Support and future enrollments", text: "Your organization has a point of contact for benefit questions, new hires, and later enrollments." },
    ],
    ctas: [
      { kind: "link", label: "Request a consultation", href: "#contacto", variant: "primary", cta: "employers_process_consultation" },
      { kind: "link", label: "Explore coverage", href: "#compare", variant: "text", cta: "employers_process_explore" },
    ],
  },
  learn: {
    id: "learn",
    heading: "What to know before you offer voluntary benefits",
    columns: [
      {
        heading: "Key considerations for employers",
        items: [
          { title: "Start with your medical plan", text: "Look at the gaps employees face today, such as deductibles or time away from work. Supplemental coverage should address a real need, not duplicate a benefit." },
          { title: "Who pays", text: "Voluntary benefits are often paid by employees, although some employers contribute. The options depend on the plan and carrier." },
          { title: "Payroll setup", text: "Confirm deduction timing, file formats, and who reconciles invoices. Settle these details before enrollment opens." },
          { title: "Tax and legal questions", text: "Pre-tax treatment, ERISA status, and employer obligations depend on how a plan is set up. Review them with your tax advisor and benefits counsel." },
          { title: "Participation rules", text: "Some carriers require a minimum group size or participation level. Ask early, especially if your team is small or spread across states." },
        ],
      },
      {
        heading: "How employee education works",
        items: [
          { title: "Plain language first", text: "We explain what triggers a benefit, what is excluded, and what the policy does not replace." },
          { title: "English and Spanish", text: "Employees can ask questions in the language they use to make decisions. The policy documents issued by the carrier still govern coverage." },
          { title: "A format that fits operations", text: "Group sessions, one-on-one conversations, or remote support are planned around shifts, locations, and available staff." },
          { title: "No pressure to enroll", text: "Employees can decline. The goal is an informed decision, not a participation quota." },
          { title: "After enrollment", text: "Employees should know how to read their certificate, update beneficiaries, and contact the carrier to file a claim." },
        ],
      },
    ],
    footnote: "General educational information. It is not legal, tax, or benefits-compliance advice.",
  },
  faq: {
    id: "questions",
    heading: "What employers usually ask first",
    lead: "These answers are a starting point, not a substitute for reviewing policy terms with a licensed agent.",
    items: [
      {
        question: "What are supplemental benefits?",
        answer:
          "Supplemental insurance is designed to complement, not replace, major medical coverage. Depending on the policy, it may pay a defined benefit after a covered accident, illness, hospitalization, or other qualifying event.",
      },
      {
        question: "Can employees choose whether to participate?",
        answer:
          "Many worksite supplemental plans are offered on a voluntary basis. Participation, eligibility, payroll setup, and employer contribution options depend on the plan and carrier.",
      },
      {
        question: "How much administrative work is involved?",
        answer:
          "It depends on your payroll system, the carrier, and the size of your team. We begin with your current process and available resources, then outline who handles deductions, enrollment, and changes before you commit.",
      },
      {
        question: "Is this available in every state?",
        answer:
          "Product availability, features, eligibility, and carrier options vary by state. A licensed agent will confirm what is available for your organization before making a recommendation.",
      },
      {
        question: "Can you support Spanish-speaking employees?",
        answer:
          "Yes. We explain options and answer questions in English and Spanish. Some carrier documents may be available only in English, so we confirm which materials exist before enrollment begins.",
      },
      {
        question: "Is Alleanza the insurance carrier?",
        answer:
          "No. Alleanza Insurance Corp. is an independent agency. We help you review options and educate employees. The applicable insurance company issues the policies, determines eligibility, and decides claims.",
      },
    ],
    ctas: [{ kind: "whatsapp", label: "Message on WhatsApp", variant: "secondary", cta: "employers_faq_whatsapp" }],
  },
  contact: {
    id: "contacto",
    heading: "Talk through what would work for your team",
    lead: "Share a few details. We’ll help you review the available options and decide whether voluntary benefits make sense for your organization.",
    formTitle: "Request a consultation",
    formBadge: "No obligation",
    fields: {
      name: { label: "Full name", required: true },
      company: { label: "Organization", required: true },
      email: { label: "Work email", placeholder: "you@company.com", required: true },
      phone: { label: "Phone", required: true },
      message: { label: "What would you like to improve?", placeholder: "Employee choice, bilingual education, enrollment support…", required: false },
    },
    service: {
      label: "Benefit of interest",
      required: false,
      options: [
        { value: "guidance", label: "I’d like guidance", productId: "", leadNote: "Benefit of interest: general guidance" },
        { value: "accident", label: "Accident", productId: "", leadNote: "Benefit of interest: accident" },
        { value: "hospital", label: "Hospital indemnity", productId: "", leadNote: "Benefit of interest: hospital indemnity" },
        { value: "critical-illness", label: "Critical illness", productId: "", leadNote: "Benefit of interest: critical illness" },
        { value: "life", label: "Life insurance", productId: "", leadNote: "Benefit of interest: life insurance" },
      ],
    },
    workforceSize: {
      label: "Approximate workforce size",
      required: true,
      placeholder: "Select one",
      options: ["2–24 employees", "25–49 employees", "50–99 employees", "100–249 employees", "250+ employees"],
    },
    consent: consentTextEn,
    submitLabel: "Request a consultation",
    submittingLabel: "Sending…",
    footnote:
      "We use your information to respond to this request. Do not include employee medical information. Submitting this form does not create an application for insurance or guarantee coverage.",
    success: {
      title: "Thank you. We received your request.",
      text: "A member of Alleanza will review your information and follow up to discuss your organization’s needs.",
      again: "Send another request",
    },
    formType: "contact",
    productLine: "employer",
  },
  finalCta: {
    heading: "Ready to review your options?",
    lead: "Start with a conversation about your workforce, or keep exploring at your own pace.",
    ctas: [
      { kind: "link", label: "Request a consultation", href: "#contacto", variant: "primary", cta: "employers_final_consultation" },
      { kind: "link", label: "Explore coverage", href: "#compare", variant: "secondary", cta: "employers_final_explore" },
    ],
  },
  disclosure:
    "Alleanza Insurance Corp. is an independent agency. A licensed agent can help your organization compare available options. Policies are issued by the corresponding insurance carriers and are subject to eligibility, availability, policy terms, exclusions, and limitations. Supplemental coverage does not replace comprehensive health insurance.",
};
