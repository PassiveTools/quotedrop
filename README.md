# QuoteDrop

**Instant Quote Calculator Builder for Local Service Businesses** — built to help residential house cleaners (plus mobile auto detailers, lawn care crews, and event photographers) stop losing leads to slow "Contact Us" callbacks.

## Architecture (Zero-Backend Static Site)

QuoteDrop runs as a fast, zero-database static web application (Vanilla HTML, CSS, and JavaScript) deployed via GitHub → Netlify auto-deploy:

| File | Purpose |
| :--- | :--- |
| `index.html` | High-converting sales landing page tailored for house cleaning businesses (live interactive hero calculator, before/after comparison, 3-tier pricing, FAQ). |
| `studio.html` | **QuoteDrop Studio** — template switcher, full pricing/tier/slider/add-on editor, desktop/mobile live preview, local Leads Inbox with KPIs & CSV export, and Share & Embed tab (including a Quick Prospect Demo Link Generator). |
| `widget.html` | Standalone customer-facing calculator & iframe embed page that decodes the full calculator config directly from the URL hash (`#c=...`) with zero backend database required. Supports `?embed=1` auto-height iframe mode. |
| `styles.css` | Warm editorial Vanilla CSS design system (`#faf9f5` stone/ivory canvas, `#1c1917` charcoal ink, `#14532d` deep forest emerald primary). |
| `app.js` | Pricing engine, UTF-8 safe Base64URL `#c=...` config encoder/decoder, 4 niche templates, Formspree/Zapier webhook dispatcher, CSV exporter, and Stripe Payment Link routing. |
| `netlify.toml` | Netlify build & header configuration (explicitly permits cross-origin `<iframe>` embeds on `/widget.html`). |
| `prospect_tracker.csv` | Outreach CRM tracker for our first 30 local house cleaning prospects. |

## Monetization Tiers

- **Free Starter ($0):** 1 quote calculator, direct link & embed code, includes "Powered by QuoteDrop" badge.
- **Done-For-You Setup ($49 one-time):** We configure their exact rates, wire instant email lead alerts (Formspree/Zapier), install on their website/Instagram bio, and include 30 days of Pro.
- **QuoteDrop Pro ($29/month):** White-label mode (removes badge), instant email/SMS webhook alerts, Calendly/Stripe deposit booking buttons, unlimited edits & CSV lead export.

## Wiring Stripe Payment Links

1. Create two Stripe Payment Links in your Stripe Dashboard:
   - **$49 one-time** (`Done-For-You Setup`)
   - **$29/month recurring** (`QuoteDrop Pro`)
2. Open `app.js` and replace the two constants at the top of the file:
   ```js
   const STRIPE_SETUP_URL = "https://buy.stripe.com/YOUR_49_SETUP_LINK";
   const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/YOUR_29_PRO_LINK";
   ```
3. Commit and push to `main` — Netlify automatically redeploys the live site in ~15 seconds.

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080/index.html`, `studio.html`, or `widget.html`.
