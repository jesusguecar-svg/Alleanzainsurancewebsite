import { visibleHealthCarrierLogos } from "@/lib/content/health-carriers";
import c from "./carrier-logos.module.css";

export function HealthCarrierLogos({ locale = "es" }: { locale?: "es" | "en" }) {
  const en = locale === "en";

  return <section className={c.strip} aria-labelledby="carrier-logos-heading" data-component="health-carrier-logos">
    <p id="carrier-logos-heading" className={c.heading}>{en ? "Meet some of our insurers and coverage options" : "Conoce algunas de nuestras aseguradoras y opciones de cobertura"}</p>
    <ul className={c.logos}>
      {visibleHealthCarrierLogos.map(carrier => <li key={carrier.id}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={carrier.src} alt={en ? carrier.altEn : carrier.altEs} width={carrier.width} height={carrier.height} loading="lazy" decoding="async" />
      </li>)}
    </ul>
    <p className={c.note}>{en ? "Insurer, product, and plan availability varies by your location and eligibility." : "La disponibilidad de aseguradoras, productos y planes varía según tu ubicación y elegibilidad."}</p>
  </section>;
}
