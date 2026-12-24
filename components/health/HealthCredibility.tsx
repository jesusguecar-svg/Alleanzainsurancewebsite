import { credibilityContent, type CredibilityFact } from "@/lib/content/health-credibility";
import { verifiedGoogleSummary, type GoogleReviews } from "@/lib/google-reviews";
import p from "./platform.module.css";
import c from "./credibility.module.css";

export function HealthCredibility({ locale = "es", reviews }: { locale?: "es" | "en"; reviews: GoogleReviews | null }) {
  const en = locale === "en";
  const copy = credibilityContent(locale);
  const google = verifiedGoogleSummary(reviews);
  const facts: CredibilityFact[] = [...copy.facts];
  if (google) {
    facts.splice(1, 0, {
      id: "google",
      value: google.rating.toFixed(1),
      label: en ? `${google.count} Google reviews of our Carrollton team` : `${google.count} reseñas en Google de nuestro equipo en Carrollton`,
      note: en ? "Listing published as Villard Agency, same ownership. Not a customer count." : "Perfil publicado como Villard Agency, misma propiedad. No es un conteo de clientes.",
      href: google.url,
      external: true,
      linkLabel: en ? `${google.rating.toFixed(1)} out of 5, ${google.count} Google reviews of our Carrollton team (Villard Agency listing)` : `${google.rating.toFixed(1)} de 5, ${google.count} reseñas en Google de nuestro equipo en Carrollton (perfil de Villard Agency)`,
    });
  }

  return <section id="credibilidad" className={`${p.section} ${c.credibility}`} aria-labelledby="credibility-heading" data-component="health-credibility">
    <h2 id="credibility-heading" className={p.title}>{en ? "Who you’ll be talking to" : "Con quién vas a hablar"}</h2>
    <p className={p.lead}>{copy.description}</p>
    <dl className={c.facts}>
      {facts.map(fact => <div className={c.fact} key={fact.id}>
        <dt>{fact.label}<small>{fact.note}</small></dt>
        <dd>{fact.href ? <a href={fact.href} aria-label={fact.linkLabel} {...(fact.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{fact.value}</a> : fact.value}</dd>
      </div>)}
    </dl>
  </section>;
}
