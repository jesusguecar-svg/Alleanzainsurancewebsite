# `healthsherpa_click`: GTM change and how to verify it in GA4

Status (24 Dec 2026): **code ready in PR #60; GTM tag imported by management into the workspace
"HealthSherpa click - revisión" (8 added, 0 modified, 0 deleted), not published.** Do not import it again.
GA4 receives nothing for this event until both the site and the GTM tag are live.

## What it records

One event per click on the agreed HealthSherpa quote link (`lib/config/quote.ts`), on /health, /en/health
and the top of each guide. It replaces `cta_click` for those buttons, so one click is one event.

| Param | Value |
|---|---|
| `cta_name` | `health_quote_online` or `guide_quote_online` |
| `cta_location` | `section_compare` or `guide_top` |
| `product_line`, `language` | `health`; `es` / `en` |
| `page_path`, `page_location` | our page, with no query string |

Never sent: the HealthSherpa URL, its parameters, or anything about the visitor. It fires only with
analytics consent, never delays the link, and no other outbound link is captured. Keep GA4 Enhanced
measurement → **Outbound clicks off**; turning it on would count these clicks twice.
A click is interest, not a lead or an enrollment: do not mark it as `generate_lead`.

## GTM change (imported, do not publish yet)

The 8 items are 1 tag, 1 trigger and 6 `DLV …` variables. The variables were added because the container's existing ones
have other names; they read the same dataLayer keys, so the duplicates are harmless and nothing existing changed.

How it was imported, for reference:

Import `gtm-healthsherpa-click.json`: GTM → container `GTM-PP5RBPJH` → Admin → Import Container →
**new workspace** → **Merge** → *Overwrite conflicting*. Never choose *Overwrite* for the whole container: it deletes the
existing tags. The preview should show 1 new tag and 1 new trigger. Existing `DLV …` variables should be unchanged; if
the container names them differently, six new variables appear, which is harmless. If anything else is modified or deleted, cancel.

By hand instead:

1. Trigger → Custom Event, event name `healthsherpa_click` (exact), name `CE healthsherpa_click`.
2. Tag → GA4 Event, Measurement ID `G-GKHH8TDY77`, event name `healthsherpa_click`, params `cta_name`, `cta_location`,
   `product_line`, `language`, `page_path`, `page_location`, each from its Data Layer Variable. Consent: require
   `analytics_storage`. Trigger: `CE healthsherpa_click`.

`page_location` must stay in the tag: without it GA4 fills in the browser's full URL, query string included.

## Verify

After PR #60 is deployed, **before** publishing the GTM workspace:

1. GTM → that workspace → Preview → open `https://alleanzainsurance.org/health` and accept analytics.
2. Click "Ver planes y precios". HealthSherpa opens in a new tab.
3. Tag Assistant: one `healthsherpa_click`; tag `GA4 – healthsherpa_click` fired once; `GA4 – cta_click` did not fire.
4. GA4 → Admin → DebugView: one `healthsherpa_click`, `page_location` without `?`.
5. Decline analytics (/privacidad → "Cambiar mis preferencias de medición") and click again: no event.

After publishing: GA4 → Reports → Realtime shows it within minutes; Reports → Engagement → Events within 24–48 hours.
To break it down by button, register `cta_name` and `cta_location` as event-scoped custom dimensions (optional).
