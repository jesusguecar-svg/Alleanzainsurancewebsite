"use client";

import { useState } from "react";
import states from "./us-states.json";
import { healthOffices } from "@/lib/content/health";
import { AgentSearch } from "./AgentSearch";
import { stateNamesEn } from "./state-names";
import m from "./coverage-map.module.css";
import p from "./platform.module.css";

// Same Albers projection as us-atlas: scale 1300, translate [487.5, 305].
function project(coordinates: readonly number[]) {
  const r = Math.PI / 180, n = (Math.sin(29.5 * r) + Math.sin(45.5 * r)) / 2;
  const c = 1 + Math.sin(29.5 * r) * (2 * n - Math.sin(29.5 * r));
  const raw = (lon: number, lat: number) => { const rho = Math.sqrt(c - 2 * n * Math.sin(lat * r)) / n; return [rho * Math.sin(lon * r * n), -rho * Math.cos(lon * r * n)]; };
  const center = raw(-.6, 38.7), point = raw(coordinates[0] + 96, coordinates[1]);
  // Rounded so the server and the browser print the same coordinates.
  return [487.5 + 1300 * (point[0] - center[0]), 305 - 1300 * (point[1] - center[1])].map(value => Math.round(value * 10) / 10);
}

const offices = healthOffices.map(o => ({
  ...o,
  point: project(o.coordinates),
  addressLine: "addressLine" in o ? o.addressLine : undefined,
  localityLine: "localityLine" in o ? o.localityLine : undefined,
  mapUrl: "mapUrl" in o ? o.mapUrl : undefined,
}));
const officeStates = new Set<string>(offices.map(o => o.stateId));

export function CoverageMap({ onChoose, locale = "es" }: { onChoose: (state: string) => void; locale?: "es" | "en" }) {
  const t = (es: string, en: string) => (locale === "en" ? en : es);
  const [selected, setSelected] = useState("48");
  const [city, setCity] = useState<string | null>(null);
  const nameOf = (state: { id: string; name: string }) => (locale === "en" ? stateNamesEn[state.id] : state.name);
  const state = states.find(item => item.id === selected)!;
  const cities = offices.filter(office => office.stateId === selected);
  const office = cities.find(item => item.city === city);

  function choose(id: string, nextCity: string | null = null) { setSelected(id); setCity(nextCity); }

  return <section id="presencia" className={p.section} aria-labelledby="coverage-heading">
    <h2 id="coverage-heading" className={p.title}>{t("Dónde podemos atenderte", "Where we can help you")}</h2>
    <p className={p.lead}>{t("Red de agentes licenciados con capacidad de atención en los 50 estados. La disponibilidad de productos depende del estado, las licencias aplicables y la elegibilidad.", "A network of licensed agents serving clients across all 50 states. Product availability varies by state, applicable licensing, and eligibility.")}</p>
    <div className={m.layout}>
      <div>
        {/* Pointer shortcut for the state selector, which is the keyboard and screen-reader path. */}
        <svg viewBox="-65 -15 1050 640" className={m.map} aria-hidden="true">
          {states.map(item => <path key={item.id} d={item.path} className={m.state} data-active={selected === item.id} data-office={officeStates.has(item.id)} onClick={() => choose(item.id)}><title>{nameOf(item)}</title></path>)}
          {offices.map(item => <circle key={item.city} cx={item.point[0]} cy={item.point[1]} r="6" className={m.pin} />)}
        </svg>
        <div className={m.cities} role="group" aria-label={t("Áreas de atención", "Service areas")}>{offices.map(item => <button key={item.city} type="button" aria-pressed={selected === item.stateId && city === item.city} onClick={() => choose(item.stateId, item.city)}>{item.city}</button>)}</div>
      </div>
      <div className={m.detail}>
        <label className={m.select}>{t("Tu estado", "Your state")}<select value={selected} onChange={event => choose(event.target.value)}>{states.map(item => <option key={item.id} value={item.id}>{nameOf(item)}</option>)}</select></label>
        <div aria-live="polite">
          <h3>{office ? `${office.city}${office.city === office.state ? "" : `, ${nameOf(state)}`}` : nameOf(state)}</h3>
          <p className={m.status}>{cities.length ? t("Área de atención de Alleanza, también por teléfono o videollamada.", "An Alleanza service area, also by phone or video call.") : t("Te orientamos a distancia, por teléfono o videollamada.", "We can guide you remotely, by phone or video call.")}</p>
        </div>
        {office ? <AgentSearch key={office.city} city={office.city} locale={locale} addressLine={office.addressLine} localityLine={office.localityLine} mapUrl={office.mapUrl} /> : null}
        <button type="button" className={p.primary} onClick={() => onChoose(selected)}>{t("Hablar con un asesor", "Talk to an agent")}</button>
      </div>
    </div>
    <p className={p.legal}>{t("La disponibilidad de planes, beneficios y agentes autorizados varía según el estado. Las ciudades indicadas son áreas de atención; nuestra oficina física principal está en Carrollton, Texas. Alaska y Hawái se muestran a distinta escala.", "Plan, benefit, and licensed-agent availability varies by state. The cities shown are service areas; our physical main office is in Carrollton, Texas. Alaska and Hawaii are shown at different scales.")}</p>
  </section>;
}
