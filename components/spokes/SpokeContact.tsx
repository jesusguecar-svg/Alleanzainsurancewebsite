"use client";

import { useRef, useState, type FormEvent } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { primaryPhone } from "@/lib/config/contact";
import { attributionForLead } from "@/lib/analytics";
import { useLeadFormTracking } from "@/lib/analytics/useLeadFormTracking";
import { useSubmissionId } from "@/lib/forms/useSubmissionId";
import { validateContact, honeypotFieldName, type FieldErrors } from "@/lib/content/contact";
import { spokeWhatsappUrl, type SpokePage } from "@/lib/content/spoke-types";
import s from "./spoke.module.css";

type ExtraField = "company" | "workforceSize" | "email" | "service";

export function SpokeContact({
  page,
  service,
  onService,
}: {
  page: SpokePage<string>;
  service: string;
  onService: (value: string) => void;
}) {
  const { contact, locale } = page;
  const { fields, workforceSize, productLine } = contact;
  const en = locale === "en";
  const tracking = useLeadFormTracking(contact.formType);
  const submission = useSubmissionId();
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");

  function focusField(name: string) {
    const field = formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`);
    field?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const selectedOption =
      contact.service.options.find((option) => option.value === service) ?? contact.service.options[0];
    const message = [
      selectedOption.leadNote,
      fields.company && read("company") && fields.company.label + ": " + read("company"),
      workforceSize && read("workforceSize") && workforceSize.label + ": " + read("workforceSize"),
      read("message"),
    ]
      .filter(Boolean)
      .join("\n")
      .slice(0, 2000);
    const lead = {
      name: read("name"),
      phone: read("phone"),
      email: read("email"),
      message,
      productId: selectedOption.productId,
      consent: data.has("consent"),
      source: window.location.pathname,
      [honeypotFieldName]: read(honeypotFieldName),
    };
    const fieldErrors: FieldErrors & Partial<Record<ExtraField, string>> = validateContact(lead, locale);
    if (fields.company?.required && !read("company")) {
      fieldErrors.company = en ? "Enter your organization." : "Escribe el nombre de tu organización.";
    }
    if (fields.email.required && !read("email")) {
      fieldErrors.email = en ? "Enter your email address." : "Escribe tu correo electrónico.";
    }
    if (workforceSize?.required && !read("workforceSize")) {
      fieldErrors.workforceSize = en ? "Select a workforce size." : "Selecciona el tamaño del equipo.";
    }
    if (contact.service.required && !service) {
      fieldErrors.service = en ? "Choose an option." : "Selecciona una opción.";
    }
    const firstInvalid = (
      ["name", "company", "phone", "email", "workforceSize", "service", "message", "consent"] as const
    ).find((name) => fieldErrors[name as keyof typeof fieldErrors]);
    if (firstInvalid) {
      tracking.error("validation");
      setError(String(fieldErrors[firstInvalid as keyof typeof fieldErrors]));
      focusField(firstInvalid === "service" ? "service" : firstInvalid);
      return;
    }
    setStatus("sending");
    setError("");
    const failed = en
      ? "We couldn’t send your request. Try again or call us."
      : "No pudimos enviar tu solicitud. Inténtalo de nuevo o llámanos.";
    const unavailable = en
      ? "The form is not available yet. Try later or call us."
      : "El formulario todavía no está disponible. Intenta más tarde o llámanos.";
    const network = en
      ? "We couldn’t send your request. Check your connection and try again."
      : "No pudimos enviar tu solicitud. Revisa tu conexión e inténtalo de nuevo.";
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lead,
          attribution: attributionForLead(),
          form_type: contact.formType,
          product_line: contact.productLine,
          submission_id: submission.current(),
        }),
        signal: AbortSignal.timeout(15000),
      });
      const body = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: FieldErrors }
        | null;
      if (!response.ok || !body?.ok) {
        tracking.error(response.status);
        if (response.status === 422 && body?.errors) {
          const apiFirst = (["name", "phone", "email", "message", "productId", "consent"] as const).find(
            (name) => body.errors?.[name],
          );
          setError(apiFirst ? String(body.errors[apiFirst]) : failed);
          setStatus("idle");
          if (apiFirst) focusField(apiFirst === "productId" ? "service" : apiFirst);
          return;
        }
        setError(response.status === 503 ? body?.error || unavailable : body?.error || failed);
        setStatus("idle");
        return;
      }
      tracking.success(productLine);
      submission.reset();
      setStatus("success");
    } catch {
      tracking.error("network");
      setError(network);
      setStatus("idle");
    }
  }

  return (
    <section id="contacto" className={s.mist}>
      <div className={s.frame + " " + s.split}>
        <div>
          <h2>{contact.heading}</h2>
          <p>{contact.lead}</p>
          <div className={s.actions}>
            <a
              className={s.secondary}
              href={"tel:" + primaryPhone.href}
              data-cta={page.id + "_phone"}
              data-product-line={productLine}
            >
              <Phone size={17} />
              {primaryPhone.label}
            </a>
            <a
              className={s.secondary}
              href={spokeWhatsappUrl(page.whatsapp)}
              data-cta={page.id + "_contact_whatsapp"}
              data-product-line={productLine}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
          </div>
        </div>
        {status === "success" ? (
          <div role="status" className={s.panel}>
            <h3>{contact.success.title}</h3>
            <p>{contact.success.text}</p>
            <button
              type="button"
              className={s.text}
              onClick={() => {
                onService("guidance");
                setStatus("idle");
              }}
            >
              {contact.success.again}
            </button>
          </div>
        ) : (
          <form
            ref={formRef}
            className={s.panel}
            method="post"
            noValidate
            aria-busy={status === "sending"}
            onSubmit={submit}
            onChangeCapture={() => tracking.onStart(productLine)}
          >
            <small>{contact.formBadge}</small>
            <h3>{contact.formTitle}</h3>
            <input hidden tabIndex={-1} autoComplete="off" name={honeypotFieldName} />
            <fieldset disabled={status === "sending"} className={s.fields}>
              {(["name", "phone", "email", "company"] as const).map((key) => {
                const field = fields[key];
                return (
                  field && (
                    <label key={key} className={key === "email" && !fields.company ? s.full : undefined}>
                      {field.label}
                      <input
                        name={key}
                        required={field.required}
                        placeholder={field.placeholder}
                        type={key === "phone" ? "tel" : key === "email" ? "email" : "text"}
                        autoComplete={key === "phone" ? "tel" : key === "company" ? "organization" : key}
                        maxLength={key === "email" ? 254 : 120}
                      />
                    </label>
                  )
                );
              })}
              {workforceSize && (
                <label className={s.full}>
                  {workforceSize.label}
                  <select name="workforceSize" required={workforceSize.required} defaultValue="">
                    <option value="">{workforceSize.placeholder}</option>
                    {workforceSize.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className={s.full}>
                {contact.service.label}
                <select
                  name="service"
                  value={service}
                  required={contact.service.required}
                  onChange={(e) => onService(e.target.value)}
                >
                  {contact.service.options.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>
              <label className={s.full}>
                {fields.message.label}
                <textarea
                  name="message"
                  required={fields.message.required}
                  placeholder={fields.message.placeholder}
                  rows={3}
                  maxLength={1700}
                />
              </label>
              <div className={s.full}>
                <label className={s.consent}>
                  <input type="checkbox" name="consent" required />
                  {contact.consent}
                </label>
                <a
                  className={s.text}
                  href={en ? "/en/privacy" : "/privacidad"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {en ? "Privacy policy" : "Política de privacidad"}
                </a>
              </div>
              {error && (
                <p className={s.full} role="alert">
                  {error}
                </p>
              )}
              <button
                className={s.primary + " " + s.full}
                data-cta={page.id + "_submit"}
                data-product-line={productLine}
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? contact.submittingLabel : contact.submitLabel}
              </button>
            </fieldset>
            <small>{contact.footnote}</small>
          </form>
        )}
      </div>
    </section>
  );
}
