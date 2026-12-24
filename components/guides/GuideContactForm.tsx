"use client";

import { useState } from "react";
import { HealthContact } from "@/components/health/HealthContact";
import type { GuideLocale } from "@/lib/content/guides/types";
import s from "@/components/health/health.module.css";
import p from "@/components/health/platform.module.css";
import f from "./guide-form.module.css";

/** The guides' lead form: the health page's form in the guide's language. Every guide is about Marketplace plans, so it doesn't ask for the coverage type. */
export function GuideContactForm({ locale }: { locale: GuideLocale }) {
  const [service, setService] = useState("aca");
  return <div className={`${s.page} ${p.platform} ${f.form}`}><div className={p.advisor}><HealthContact locale={locale} selectedService={service} onService={setService} askService={false} /></div></div>;
}
