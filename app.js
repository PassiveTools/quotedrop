/* ============================================================================
   QuoteDrop Core Engine — Pricing, Zero-DB URL Config, Widget, Studio & Leads
   ============================================================================ */

// ============================================================================
// PAYMENT LINKS — Paste your live Stripe Payment Links below and push to main
// ============================================================================
const STRIPE_SETUP_URL = "https://buy.stripe.com/8x200jfmJcVV9n55q3gjC00";
const STRIPE_CHECKOUT_URL = "https://buy.stripe.com/dRmcN53E1f437eX8CfgjC01";

const QUOTEDROP_STORAGE_KEYS = {
  DRAFT_CONFIG: "quotedrop_studio_config_v1",
  LEADS: "quotedrop_leads_v1",
};

const BRAND_SWATCHES = [
  "#14532d", // Deep Forest Emerald
  "#0f4c5c", // Coastal Slate Teal
  "#1e3a5f", // Classic Navy
  "#7c2d12", // Warm Terracotta
  "#3f3f46", // Editorial Charcoal
  "#4c1d95", // Deep Plum
];

// ============================================================================
// NICHE TEMPLATES
// ============================================================================

const TEMPLATES = {
  cleaning: {
    templateId: "cleaning",
    nicheLabel: "House Cleaning",
    businessName: "Pine & Cedar Home Cleaning",
    tagline: "Transparent instant estimate — no walkthrough needed",
    brandColor: "#14532d",
    phone: "(512) 555-0194",
    baseFee: 65,
    rangeBufferPct: 8,
    showBadge: true,
    webhookUrl: "",
    bookingUrl: "",
    bookingLabel: "Lock In Your Cleaning Date →",
    ctaText: "Send My Instant Quote",
    disclaimer: "Estimate based on typical home condition. Final price confirmed before we begin.",
    tiers: [
      {
        id: "standard",
        name: "Standard Clean",
        description: "Kitchen, baths, dusting, vacuum & mop",
        multiplier: 1.0,
      },
      {
        id: "deep",
        name: "Deep First-Time",
        description: "Baseboards, cabinets, fixtures & detail",
        multiplier: 1.45,
      },
      {
        id: "move",
        name: "Move-In / Out",
        description: "Empty home top-to-bottom reset",
        multiplier: 1.75,
      },
    ],
    units: [
      { id: "beds", label: "Bedrooms", min: 1, max: 7, step: 1, defaultVal: 3, unitPrice: 22, suffix: "bd" },
      { id: "baths", label: "Bathrooms", min: 1, max: 6, step: 0.5, defaultVal: 2, unitPrice: 28, suffix: "ba" },
      { id: "sqft", label: "Approx. Home Size", min: 600, max: 4500, step: 100, defaultVal: 1800, unitPrice: 0.035, suffix: "sq ft" },
    ],
    frequencies: [
      { id: "once", label: "One-Time", discountPct: 0 },
      { id: "monthly", label: "Monthly", discountPct: 8 },
      { id: "biweekly", label: "Bi-Weekly", discountPct: 15 },
      { id: "weekly", label: "Weekly", discountPct: 22 },
    ],
    addons: [
      { id: "oven", label: "Inside Oven", price: 35 },
      { id: "fridge", label: "Inside Fridge", price: 35 },
      { id: "windows", label: "Interior Windows", price: 45 },
      { id: "pets", label: "Pet Hair Detail", price: 30 },
      { id: "laundry", label: "Laundry Fold", price: 25 },
      { id: "baseboards", label: "Hand-Wipe Baseboards", price: 40 },
    ],
  },

  detailing: {
    templateId: "detailing",
    nicheLabel: "Mobile Auto Detailing",
    businessName: "Apex Mobile Auto Detail",
    tagline: "We come to your driveway — instant vehicle quote",
    brandColor: "#1e3a5f",
    phone: "(512) 555-0148",
    baseFee: 75,
    rangeBufferPct: 6,
    showBadge: true,
    webhookUrl: "",
    bookingUrl: "",
    bookingLabel: "Reserve Your Driveway Slot →",
    ctaText: "Get My Detail Quote",
    disclaimer: "Heavily soiled interiors or excessive pet hair confirmed on-site before work starts.",
    tiers: [
      {
        id: "refresh",
        name: "Express Refresh",
        description: "Foam wash, vacuum, wipe-down & glass",
        multiplier: 1.0,
      },
      {
        id: "full",
        name: "Full In & Out",
        description: "Shampoo, leather conditioning & sealant",
        multiplier: 1.6,
      },
      {
        id: "showroom",
        name: "Showroom Polish",
        description: "Clay bar, 1-step polish & 6-mo ceramic",
        multiplier: 2.25,
      },
    ],
    units: [
      { id: "rows", label: "Rows of Seating", min: 1, max: 3, step: 1, defaultVal: 2, unitPrice: 30, suffix: "rows" },
      { id: "vehicles", label: "Number of Vehicles", min: 1, max: 4, step: 1, defaultVal: 1, unitPrice: 60, suffix: "car(s)" },
    ],
    frequencies: [
      { id: "once", label: "One-Time", discountPct: 0 },
      { id: "quarterly", label: "Quarterly", discountPct: 10 },
      { id: "monthly", label: "Monthly VIP", discountPct: 18 },
    ],
    addons: [
      { id: "pet", label: "Pet Hair Extraction", price: 45 },
      { id: "engine", label: "Engine Bay Clean", price: 40 },
      { id: "headlights", label: "Headlight Restore", price: 55 },
      { id: "ozone", label: "Odor Ozone Treat", price: 65 },
    ],
  },

  lawncare: {
    templateId: "lawncare",
    nicheLabel: "Lawn Care",
    businessName: "Greenline Turf & Lawn",
    tagline: "Instant yard estimate — reliable weekly routes",
    brandColor: "#14532d",
    phone: "(512) 555-0172",
    baseFee: 35,
    rangeBufferPct: 8,
    showBadge: true,
    webhookUrl: "",
    bookingUrl: "",
    bookingLabel: "Claim Your Route Day →",
    ctaText: "Send My Lawn Estimate",
    disclaimer: "Final quote confirmed via satellite lot view or first visit. No long-term contracts.",
    tiers: [
      {
        id: "mow",
        name: "Mow, Edge & Blow",
        description: "Precision cut, string trim & clean walk",
        multiplier: 1.0,
      },
      {
        id: "plus",
        name: "Lawn + Bed Care",
        description: "Includes bed weeding & shrub shaping",
        multiplier: 1.5,
      },
      {
        id: "cleanup",
        name: "Overgrowth Reset",
        description: "Tall grass cutback & seasonal haul-away",
        multiplier: 1.95,
      },
    ],
    units: [
      { id: "lot", label: "Approx. Turf Area", min: 2, max: 25, step: 1, defaultVal: 7, unitPrice: 6.5, suffix: "k sq ft" },
      { id: "beds", label: "Landscape Beds", min: 0, max: 10, step: 1, defaultVal: 2, unitPrice: 14, suffix: "beds" },
    ],
    frequencies: [
      { id: "once", label: "One-Time", discountPct: 0 },
      { id: "biweekly", label: "Bi-Weekly", discountPct: 12 },
      { id: "weekly", label: "Weekly", discountPct: 20 },
    ],
    addons: [
      { id: "bag", label: "Bag & Haul Clippings", price: 20 },
      { id: "leaves", label: "Leaf Cleanup", price: 55 },
      { id: "mulch", label: "Mulch Refresh", price: 65 },
      { id: "aerate", label: "Core Aeration", price: 95 },
    ],
  },

  photography: {
    templateId: "photography",
    nicheLabel: "Event Photography",
    businessName: "Alder & Light Photography",
    tagline: "Instant event coverage estimate — full hi-res gallery",
    brandColor: "#7c2d12",
    phone: "(512) 555-0129",
    baseFee: 180,
    rangeBufferPct: 5,
    showBadge: true,
    webhookUrl: "",
    bookingUrl: "",
    bookingLabel: "Check Date Availability →",
    ctaText: "Request Date & Quote",
    disclaimer: "Includes curated high-resolution online gallery & print release. Travel >30 mi quoted separately.",
    tiers: [
      {
        id: "essential",
        name: "Essential Coverage",
        description: "Lead photographer + edited online gallery",
        multiplier: 1.0,
      },
      {
        id: "story",
        name: "Full Story + Rush",
        description: "Extended retouching & 48-hr preview set",
        multiplier: 1.3,
      },
      {
        id: "dual",
        name: "Dual-Shooter Team",
        description: "Two photographers for full multi-angle coverage",
        multiplier: 1.75,
      },
    ],
    units: [
      { id: "hours", label: "Coverage Hours", min: 1, max: 10, step: 1, defaultVal: 3, unitPrice: 165, suffix: "hrs" },
      { id: "guests", label: "Estimated Guests", min: 10, max: 250, step: 10, defaultVal: 60, unitPrice: 1.2, suffix: "guests" },
    ],
    frequencies: [
      { id: "single", label: "Single Event", discountPct: 0 },
      { id: "multi", label: "2-Event Bundle", discountPct: 10 },
      { id: "annual", label: "Annual Partner", discountPct: 18 },
    ],
    addons: [
      { id: "sneak", label: "24-Hr Sneak Peek", price: 110 },
      { id: "album", label: "Heirloom Print Album", price: 240 },
      { id: "reel", label: "Highlight Video Reel", price: 325 },
      { id: "booth", label: "Portrait Backdrop Station", price: 180 },
    ],
  },
};

// ============================================================================
// UTILITIES
// ============================================================================

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return "$" + Math.round(num).toLocaleString("en-US");
}

function sanitizeHexColor(hex, fallback = "#14532d") {
  if (typeof hex !== "string") return fallback;
  const cleaned = hex.trim().replace(/^#?/, "#");
  return /^#[0-9a-fA-F]{6}$/.test(cleaned) ? cleaned : fallback;
}

function hexToSoftTint(hex, alpha = 0.09) {
  const safe = sanitizeHexColor(hex);
  const r = parseInt(safe.slice(1, 3), 16);
  const g = parseInt(safe.slice(3, 5), 16);
  const b = parseInt(safe.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function showToast(message) {
  let toast = document.getElementById("qd-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "qd-toast";
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

async function copyToClipboard(text, successMsg = "Copied to clipboard") {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
      return true;
    } catch {
      showToast("Copy failed — select and copy manually");
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
}

// ============================================================================
// ZERO-DB URL HASH ENCODER / DECODER (#c=...)
// ============================================================================

function toBase64Url(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(b64) {
  let padded = b64.replace(/-/g, "+").replace(/_/g, "/");
  while (padded.length % 4 !== 0) padded += "=";
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/**
 * Encodes a calculator config into a compact Base64URL payload by only storing
 * fields that differ from its base template.
 */
function encodeConfig(config) {
  const templateId = TEMPLATES[config.templateId] ? config.templateId : "cleaning";
  const base = TEMPLATES[templateId];
  const diff = { templateId };

  for (const key of Object.keys(base)) {
    if (key === "templateId") continue;
    if (JSON.stringify(config[key]) !== JSON.stringify(base[key])) {
      diff[key] = config[key];
    }
  }
  return toBase64Url(JSON.stringify(diff));
}

function decodeConfig(encoded) {
  try {
    const parsed = JSON.parse(fromBase64Url(encoded));
    const templateId = TEMPLATES[parsed.templateId] ? parsed.templateId : "cleaning";
    const merged = { ...clone(TEMPLATES[templateId]), ...parsed, templateId };
    merged.brandColor = sanitizeHexColor(merged.brandColor, TEMPLATES[templateId].brandColor);
    return merged;
  } catch (err) {
    console.warn("QuoteDrop: failed to decode config hash, using default template.", err);
    return clone(TEMPLATES.cleaning);
  }
}

function buildWidgetUrl(config, { embed = false } = {}) {
  const baseUrl = new URL("widget.html", window.location.href);
  if (embed) {
    baseUrl.searchParams.set("embed", "1");
  }
  baseUrl.hash = "c=" + encodeConfig(config);
  return baseUrl.toString();
}

function getConfigFromLocation() {
  const hash = window.location.hash || "";
  const match = hash.match(/c=([^&]+)/);
  if (match && match[1]) {
    return decodeConfig(match[1]);
  }

  // Optional query-string shortcuts for fast demo links (?template=cleaning&biz=...&color=...)
  const params = new URLSearchParams(window.location.search);
  const templateId = TEMPLATES[params.get("template")] ? params.get("template") : "cleaning";
  const cfg = clone(TEMPLATES[templateId]);
  if (params.get("biz")) cfg.businessName = params.get("biz").slice(0, 80);
  if (params.get("tagline")) cfg.tagline = params.get("tagline").slice(0, 120);
  if (params.get("color")) cfg.brandColor = sanitizeHexColor(params.get("color"), cfg.brandColor);
  if (params.get("phone")) cfg.phone = params.get("phone").slice(0, 30);
  if (params.get("whitelabel") === "1") cfg.showBadge = false;
  return cfg;
}

// ============================================================================
// STRIPE CHECKOUT ROUTING
// ============================================================================

function isLiveStripeUrl(url) {
  return typeof url === "string" && /^https:\/\/.+/.test(url.trim()) && !url.includes("REPLACE_WITH_");
}

function handleStripeCheckout(plan) {
  const targetUrl = plan === "setup" ? STRIPE_SETUP_URL : STRIPE_CHECKOUT_URL;
  if (isLiveStripeUrl(targetUrl)) {
    window.open(targetUrl.trim(), "_blank", "noopener,noreferrer");
    return;
  }

  // Graceful fallback before Stripe Payment Links are pasted into app.js
  const modal = document.getElementById("checkout-modal");
  if (modal) {
    const titleEl = modal.querySelector("[data-modal-title]");
    const bodyEl = modal.querySelector("[data-modal-body]");
    if (plan === "setup") {
      titleEl.textContent = "Done-For-You Setup ($49 one-time)";
      bodyEl.textContent =
        "Stripe checkout is almost wired up. While we connect our payment link, you can launch QuoteDrop Studio right now for free and build your calculator in 2 minutes.";
    } else {
      titleEl.textContent = "QuoteDrop Pro ($29/month)";
      bodyEl.textContent =
        "Stripe checkout is almost wired up. Try every Pro setting inside QuoteDrop Studio right now — white-label mode, webhooks, booking links, and CSV lead export.";
    }
    modal.classList.add("open");
  } else {
    showToast("Stripe link not configured yet — open Studio to try free!");
  }
}

function bindCheckoutButtons() {
  document.querySelectorAll("[data-checkout]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      handleStripeCheckout(btn.getAttribute("data-checkout"));
    });
  });

  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        modal.classList.remove("open");
      }
    });
  }
}

// ============================================================================
// PRICING CALCULATION ENGINE
// ============================================================================

function calculateQuote(config, selection) {
  const tiers = config.tiers || [];
  const units = config.units || [];
  const frequencies = config.frequencies || [];
  const addons = config.addons || [];

  const tier = tiers.find((t) => t.id === selection.tierId) || tiers[0] || { name: "Standard", multiplier: 1 };
  const freq = frequencies.find((f) => f.id === selection.freqId) || frequencies[0] || { label: "One-Time", discountPct: 0 };

  let unitsSubtotal = 0;
  const unitSummary = [];
  for (const u of units) {
    const val = Number(selection.units[u.id] ?? u.defaultVal ?? u.min);
    unitsSubtotal += val * (Number(u.unitPrice) || 0);
    unitSummary.push(`${val} ${u.suffix || u.label}`);
  }

  const baseFee = Number(config.baseFee) || 0;
  const multiplier = Number(tier.multiplier) || 1;
  const serviceSubtotal = (baseFee + unitsSubtotal) * multiplier;
  const discountPct = Number(freq.discountPct) || 0;
  const discountAmount = serviceSubtotal * (discountPct / 100);

  const selectedAddons = addons.filter((a) => selection.addonIds.includes(a.id));
  const addonsTotal = selectedAddons.reduce((sum, a) => sum + (Number(a.price) || 0), 0);

  const midpoint = Math.max(0, Math.round(serviceSubtotal - discountAmount + addonsTotal));
  const buffer = Math.max(0, Number(config.rangeBufferPct) || 0);

  let low = midpoint;
  let high = midpoint;
  if (buffer > 0 && midpoint > 0) {
    low = Math.max(5, Math.round((midpoint * (1 - buffer / 100)) / 5) * 5);
    high = Math.max(low + 5, Math.round((midpoint * (1 + buffer / 100)) / 5) * 5);
  }

  const formattedRange = low === high ? formatCurrency(midpoint) : `${formatCurrency(low)} – ${formatCurrency(high)}`;

  return {
    tier,
    freq,
    unitSummary,
    selectedAddons,
    discountAmount: Math.round(discountAmount),
    discountPct,
    midpoint,
    low,
    high,
    formattedRange,
  };
}

// ============================================================================
// LEADS STORAGE & CSV EXPORT
// ============================================================================

function getLeads() {
  try {
    const raw = localStorage.getItem(QUOTEDROP_STORAGE_KEYS.LEADS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLeads(leads) {
  try {
    localStorage.setItem(QUOTEDROP_STORAGE_KEYS.LEADS, JSON.stringify(leads));
  } catch (err) {
    console.warn("QuoteDrop: could not persist leads to localStorage", err);
  }
}

function recordLead(lead) {
  const leads = getLeads();
  leads.unshift(lead);
  saveLeads(leads);
  return lead;
}

function updateLeadStatus(id, status) {
  const leads = getLeads().map((l) => (l.id === id ? { ...l, status } : l));
  saveLeads(leads);
  return leads;
}

function deleteLead(id) {
  const leads = getLeads().filter((l) => l.id !== id);
  saveLeads(leads);
  return leads;
}

function csvEscape(val) {
  const str = String(val ?? "");
  if (/[",\n\r]/.test(str)) {
    return '"' + str.replace(/"/g, '""') + '"';
  }
  return str;
}

function exportLeadsToCsv(leads) {
  const headers = [
    "Quote Ref",
    "Date",
    "Status",
    "Business",
    "Customer Name",
    "Email",
    "Phone",
    "Service Tier",
    "Frequency",
    "Sizing",
    "Add-Ons",
    "Estimate Range",
    "Estimate Midpoint ($)",
    "Notes",
  ];
  const rows = leads.map((l) => [
    l.id,
    new Date(l.createdAt).toLocaleString(),
    l.status || "new",
    l.businessName,
    l.customerName,
    l.customerEmail,
    l.customerPhone,
    l.tierName,
    l.frequencyLabel,
    l.unitSummary,
    l.addonsSummary,
    l.estimateRange,
    l.estimateMidpoint,
    l.notes || "",
  ]);

  const csv = [headers, ...rows].map((row) => row.map(csvEscape).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `quotedrop-leads-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`Exported ${leads.length} lead${leads.length === 1 ? "" : "s"} to CSV`);
}

async function dispatchWebhook(webhookUrl, payload) {
  if (!webhookUrl || !/^https?:\/\/.+/.test(webhookUrl.trim())) {
    return { sent: false, skipped: true };
  }
  const url = webhookUrl.trim();
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    return { sent: res.ok, status: res.status };
  } catch {
    // Fallback for Zapier/Make catch hooks that don't send CORS preflight headers
    try {
      await fetch(url, {
        method: "POST",
        mode: "no-cors",
        body: JSON.stringify(payload),
      });
      return { sent: true, opaque: true };
    } catch (err) {
      return { sent: false, error: err.message };
    }
  }
}

// ============================================================================
// INTERACTIVE QUOTE CALCULATOR WIDGET RENDERER
// ============================================================================

function mountQuoteWidget(container, config, options = {}) {
  const prevState = options.preserveState || {};
  const state = {
    tierId:
      config.tiers.some((t) => t.id === prevState.tierId)
        ? prevState.tierId
        : config.tiers[0]?.id || "",
    freqId:
      config.frequencies.some((f) => f.id === prevState.freqId)
        ? prevState.freqId
        : (config.frequencies.find((f) => f.id === "biweekly")?.id || config.frequencies[0]?.id || ""),
    units: {},
    addonIds: (prevState.addonIds || []).filter((id) => config.addons.some((a) => a.id === id)),
    submittedLead: null,
  };

  for (const u of config.units) {
    const existing = prevState.units?.[u.id];
    const clamped =
      existing !== undefined
        ? Math.min(Number(u.max), Math.max(Number(u.min), Number(existing)))
        : Number(u.defaultVal ?? u.min);
    state.units[u.id] = clamped;
  }

  const accent = sanitizeHexColor(config.brandColor);
  const accentSoft = hexToSoftTint(accent, 0.09);

  function render() {
    const quote = calculateQuote(config, state);

    if (state.submittedLead) {
      const lead = state.submittedLead;
      const bookingHtml =
        config.bookingUrl && /^https?:\/\/.+/.test(config.bookingUrl.trim())
          ? `<a class="qd-submit-btn" style="display:block;text-align:center;" href="${escapeHtml(
              config.bookingUrl.trim()
            )}" target="_blank" rel="noopener noreferrer">${escapeHtml(
              config.bookingLabel || "Book Your Appointment →"
            )}</a>`
          : "";

      container.innerHTML = `
        <div class="qd-widget" style="--w-accent:${accent};--w-accent-soft:${accentSoft};">
          <div class="qd-widget-header">
            <div>
              <div class="qd-biz-name">${escapeHtml(config.businessName)}</div>
              <p class="qd-biz-tagline">${escapeHtml(config.tagline)}</p>
            </div>
            ${config.phone ? `<span class="qd-biz-phone">${escapeHtml(config.phone)}</span>` : ""}
          </div>
          <div class="qd-widget-body">
            <div class="qd-confirm">
              <div class="qd-confirm-check" aria-hidden="true">✓</div>
              <h3>Estimate Sent, ${escapeHtml(lead.customerName.split(" ")[0] || "Thank You")}</h3>
              <p class="qd-confirm-sub">Reference <strong class="mono">${escapeHtml(
                lead.id
              )}</strong> — we received your details and will confirm shortly.</p>
              <div class="qd-confirm-box">
                <div class="qd-confirm-row"><span>Estimated Price</span><strong class="mono">${escapeHtml(
                  lead.estimateRange
                )}</strong></div>
                <div class="qd-confirm-row"><span>Service</span><span>${escapeHtml(lead.tierName)} (${escapeHtml(
        lead.frequencyLabel
      )})</span></div>
                <div class="qd-confirm-row"><span>Details</span><span>${escapeHtml(lead.unitSummary)}</span></div>
                ${
                  lead.addonsSummary !== "None"
                    ? `<div class="qd-confirm-row"><span>Add-Ons</span><span>${escapeHtml(
                        lead.addonsSummary
                      )}</span></div>`
                    : ""
                }
              </div>
              <div class="qd-confirm-actions">
                ${bookingHtml}
                <button type="button" class="btn btn-secondary btn-block" data-qd-reset>Adjust Estimate</button>
              </div>
            </div>
          </div>
          ${renderBadgeHtml(config)}
        </div>
      `;

      container.querySelector("[data-qd-reset]")?.addEventListener("click", () => {
        state.submittedLead = null;
        render();
      });
      notifyEmbedHeight();
      return;
    }

    const tiersHtml = config.tiers
      .map(
        (t) => `
        <button type="button" class="qd-tier-btn ${t.id === state.tierId ? "active" : ""}" data-qd-tier="${escapeHtml(
          t.id
        )}">
          <span class="qd-tier-name">${escapeHtml(t.name)}</span>
          ${t.description ? `<span class="qd-tier-desc">${escapeHtml(t.description)}</span>` : ""}
        </button>`
      )
      .join("");

    const unitsHtml = config.units
      .map((u) => {
        const val = state.units[u.id];
        const formattedVal = Number(val).toLocaleString("en-US");
        return `
        <div class="qd-unit-row">
          <div class="qd-unit-top">
            <label class="qd-unit-label" for="qd-u-${escapeHtml(u.id)}">${escapeHtml(u.label)}</label>
            <span class="qd-unit-val" data-qd-uval="${escapeHtml(u.id)}">${formattedVal} ${escapeHtml(
          u.suffix || ""
        )}</span>
          </div>
          <input
            id="qd-u-${escapeHtml(u.id)}"
            class="qd-range"
            type="range"
            min="${Number(u.min)}"
            max="${Number(u.max)}"
            step="${Number(u.step) || 1}"
            value="${val}"
            data-qd-unit="${escapeHtml(u.id)}"
          />
        </div>`;
      })
      .join("");

    const freqHtml =
      config.frequencies && config.frequencies.length > 0
        ? `
        <div>
          <div class="qd-group-label"><span>Frequency</span><span>Recurring Savings</span></div>
          <div class="qd-freq-grid">
            ${config.frequencies
              .map(
                (f) => `
              <button type="button" class="qd-freq-btn ${
                f.id === state.freqId ? "active" : ""
              }" data-qd-freq="${escapeHtml(f.id)}">
                <span>${escapeHtml(f.label)}</span>
                ${
                  Number(f.discountPct) > 0
                    ? `<span class="qd-freq-save">Save ${Number(f.discountPct)}%</span>`
                    : `<span class="qd-freq-save" style="opacity:0.6;">Standard</span>`
                }
              </button>`
              )
              .join("")}
          </div>
        </div>`
        : "";

    const addonsHtml =
      config.addons && config.addons.length > 0
        ? `
        <div>
          <div class="qd-group-label"><span>Optional Add-Ons</span></div>
          <div class="qd-addons-grid">
            ${config.addons
              .map((a) => {
                const active = state.addonIds.includes(a.id);
                return `
                <label class="qd-addon-chip ${active ? "active" : ""}" data-qd-addon-label="${escapeHtml(a.id)}">
                  <input type="checkbox" ${active ? "checked" : ""} data-qd-addon="${escapeHtml(a.id)}" />
                  <span class="qd-addon-name">${escapeHtml(a.label)}</span>
                  <span class="qd-addon-price">+${formatCurrency(a.price)}</span>
                </label>`;
              })
              .join("")}
          </div>
        </div>`
        : "";

    container.innerHTML = `
      <div class="qd-widget" style="--w-accent:${accent};--w-accent-soft:${accentSoft};">
        <div class="qd-widget-header">
          <div>
            <div class="qd-biz-name">${escapeHtml(config.businessName)}</div>
            <p class="qd-biz-tagline">${escapeHtml(config.tagline)}</p>
          </div>
          ${config.phone ? `<span class="qd-biz-phone">${escapeHtml(config.phone)}</span>` : ""}
        </div>

        <div class="qd-widget-body">
          <div>
            <div class="qd-group-label"><span>1. Choose Service Level</span></div>
            <div class="qd-tier-grid">${tiersHtml}</div>
          </div>

          <div>
            <div class="qd-group-label"><span>2. Size & Scope</span></div>
            <div class="qd-units-list">${unitsHtml}</div>
          </div>

          ${freqHtml}
          ${addonsHtml}

          <div class="qd-summary">
            <div class="qd-summary-top">
              <span class="qd-summary-label">Estimated Price</span>
              <span class="qd-summary-price" data-qd-price>${escapeHtml(quote.formattedRange)}</span>
            </div>
            <div class="qd-summary-meta" data-qd-meta>
              ${renderSummaryMeta(quote)}
            </div>
          </div>

          <form class="qd-lead-form" data-qd-form>
            <div class="qd-form-row">
              <input class="qd-input" type="text" name="name" placeholder="Your full name *" required />
              <input class="qd-input" type="tel" name="phone" placeholder="Phone number *" required />
            </div>
            <div class="qd-form-row">
              <input class="qd-input" type="email" name="email" placeholder="Email address *" required />
              <input class="qd-input" type="text" name="notes" placeholder="Preferred day or ZIP (optional)" />
            </div>
            <button type="submit" class="qd-submit-btn" data-qd-submit>${escapeHtml(
              config.ctaText || "Send My Instant Quote"
            )}</button>
            ${config.disclaimer ? `<p class="qd-disclaimer">${escapeHtml(config.disclaimer)}</p>` : ""}
          </form>
        </div>

        ${renderBadgeHtml(config)}
      </div>
    `;

    // Wire interactions
    container.querySelectorAll("[data-qd-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.tierId = btn.getAttribute("data-qd-tier");
        container.querySelectorAll("[data-qd-tier]").forEach((b) => b.classList.toggle("active", b === btn));
        updateLiveTotals();
      });
    });

    container.querySelectorAll("[data-qd-unit]").forEach((input) => {
      input.addEventListener("input", () => {
        const id = input.getAttribute("data-qd-unit");
        const val = Number(input.value);
        state.units[id] = val;
        const u = config.units.find((item) => item.id === id);
        const valEl = container.querySelector(`[data-qd-uval="${CSS.escape(id)}"]`);
        if (valEl && u) {
          valEl.textContent = `${val.toLocaleString("en-US")} ${u.suffix || ""}`.trim();
        }
        updateLiveTotals();
      });
    });

    container.querySelectorAll("[data-qd-freq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.freqId = btn.getAttribute("data-qd-freq");
        container.querySelectorAll("[data-qd-freq]").forEach((b) => b.classList.toggle("active", b === btn));
        updateLiveTotals();
      });
    });

    container.querySelectorAll("[data-qd-addon]").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const id = checkbox.getAttribute("data-qd-addon");
        if (checkbox.checked) {
          if (!state.addonIds.includes(id)) state.addonIds.push(id);
        } else {
          state.addonIds = state.addonIds.filter((item) => item !== id);
        }
        checkbox.closest(".qd-addon-chip")?.classList.toggle("active", checkbox.checked);
        updateLiveTotals();
      });
    });

    const form = container.querySelector("[data-qd-form]");
    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const submitBtn = container.querySelector("[data-qd-submit]");
      const fd = new FormData(form);
      const latest = calculateQuote(config, state);

      const lead = {
        id: "QD-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
        createdAt: new Date().toISOString(),
        status: "new",
        businessName: config.businessName,
        templateId: config.templateId,
        customerName: String(fd.get("name") || "").trim(),
        customerPhone: String(fd.get("phone") || "").trim(),
        customerEmail: String(fd.get("email") || "").trim(),
        notes: String(fd.get("notes") || "").trim(),
        tierName: latest.tier.name,
        frequencyLabel: latest.freq.label,
        unitSummary: latest.unitSummary.join(" · "),
        addonsSummary: latest.selectedAddons.length
          ? latest.selectedAddons.map((a) => a.label).join(", ")
          : "None",
        estimateRange: latest.formattedRange,
        estimateMidpoint: latest.midpoint,
      };

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending Quote...";
      }

      if (!options.skipSave) {
        recordLead(lead);
      }

      if (config.webhookUrl) {
        await dispatchWebhook(config.webhookUrl, {
          source: "QuoteDrop",
          ...lead,
          _subject: `New ${lead.estimateRange} Quote Lead from ${lead.customerName} (${config.businessName})`,
        });
      }

      state.submittedLead = lead;
      if (typeof options.onLeadCaptured === "function") {
        options.onLeadCaptured(lead);
      }
      render();
    });

    notifyEmbedHeight();
  }

  function updateLiveTotals() {
    const quote = calculateQuote(config, state);
    const priceEl = container.querySelector("[data-qd-price]");
    const metaEl = container.querySelector("[data-qd-meta]");
    if (priceEl) priceEl.textContent = quote.formattedRange;
    if (metaEl) metaEl.innerHTML = renderSummaryMeta(quote);
  }

  render();
  return { getState: () => clone(state) };
}

function renderSummaryMeta(quote) {
  const parts = [
    `<span>${escapeHtml(quote.tier.name)}</span>`,
    `<span>${escapeHtml(quote.unitSummary.join(" · "))}</span>`,
  ];
  if (quote.selectedAddons.length > 0) {
    parts.push(`<span>+${quote.selectedAddons.length} add-on${quote.selectedAddons.length > 1 ? "s" : ""}</span>`);
  }
  if (quote.discountAmount > 0) {
    parts.push(
      `<span class="qd-summary-savings">Saving ${formatCurrency(quote.discountAmount)} (${quote.discountPct}% off)</span>`
    );
  }
  return parts.join("");
}

function renderBadgeHtml(config) {
  if (config.showBadge === false) return "";
  const homeUrl = new URL("index.html?ref=widget", window.location.href).toString();
  return `
    <div class="qd-powered-by">
      <span>Instant quote powered by</span>
      <a href="${escapeHtml(homeUrl)}" target="_blank" rel="noopener noreferrer">QuoteDrop</a>
    </div>
  `;
}

function notifyEmbedHeight() {
  if (window.parent && window.parent !== window) {
    const height = document.documentElement.scrollHeight;
    window.parent.postMessage({ type: "quotedrop:resize", height }, "*");
  }
}

// ============================================================================
// PAGE INITIALIZERS
// ============================================================================

function initLandingPage() {
  bindCheckoutButtons();

  // Mobile nav toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");
  menuBtn?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  // Mount live interactive House Cleaning demo in hero
  const heroMount = document.getElementById("hero-calculator-mount");
  if (heroMount) {
    mountQuoteWidget(heroMount, clone(TEMPLATES.cleaning), {
      onLeadCaptured: () => {
        showToast("Demo quote captured! View it inside QuoteDrop Studio → Leads Inbox.");
      },
    });
  }
}

function initWidgetPage() {
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get("embed") === "1";
  if (isEmbed) {
    document.body.classList.add("embed-mode");
  }

  const config = getConfigFromLocation();
  document.title = `${config.businessName} — Instant Quote`;

  const mount = document.getElementById("widget-mount");
  if (mount) {
    mountQuoteWidget(mount, config);
  }

  if (typeof ResizeObserver !== "undefined" && mount) {
    const ro = new ResizeObserver(() => notifyEmbedHeight());
    ro.observe(mount);
  }
  window.addEventListener("hashchange", () => {
    const updated = getConfigFromLocation();
    document.title = `${updated.businessName} — Instant Quote`;
    if (mount) mountQuoteWidget(mount, updated);
  });
}

function initStudioPage() {
  bindCheckoutButtons();

  // Determine initial config: ?template= query param > saved draft > default cleaning
  const params = new URLSearchParams(window.location.search);
  const requestedTemplate = params.get("template");
  let config;
  if (requestedTemplate && TEMPLATES[requestedTemplate]) {
    config = clone(TEMPLATES[requestedTemplate]);
  } else {
    try {
      const saved = localStorage.getItem(QUOTEDROP_STORAGE_KEYS.DRAFT_CONFIG);
      config = saved ? JSON.parse(saved) : clone(TEMPLATES.cleaning);
    } catch {
      config = clone(TEMPLATES.cleaning);
    }
  }

  let previewHandle = null;

  function persistConfig() {
    try {
      localStorage.setItem(QUOTEDROP_STORAGE_KEYS.DRAFT_CONFIG, JSON.stringify(config));
    } catch {
      // Ignore storage quota issues
    }
  }

  // ---- Tabs ----
  const tabBtns = document.querySelectorAll("[data-studio-tab]");
  const tabPanels = document.querySelectorAll("[data-studio-panel]");

  function switchTab(tabName) {
    tabBtns.forEach((btn) => btn.classList.toggle("active", btn.getAttribute("data-studio-tab") === tabName));
    tabPanels.forEach((panel) => panel.classList.toggle("hidden", panel.getAttribute("data-studio-panel") !== tabName));
    if (tabName === "leads") renderLeadsTab();
    if (tabName === "share") updateShareOutputs();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-studio-tab")));
  });

  // ---- Template Switcher ----
  const templateBar = document.getElementById("template-switcher");
  function renderTemplateSwitcher() {
    if (!templateBar) return;
    templateBar.innerHTML = Object.values(TEMPLATES)
      .map(
        (tpl) => `
        <button type="button" class="template-pill ${
          config.templateId === tpl.templateId ? "active" : ""
        }" data-tpl-pick="${tpl.templateId}">
          ${escapeHtml(tpl.nicheLabel)}
        </button>`
      )
      .join("");

    templateBar.querySelectorAll("[data-tpl-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-tpl-pick");
        if (!TEMPLATES[id]) return;
        config = clone(TEMPLATES[id]);
        persistConfig();
        renderAllBuilderFields();
        renderPreview();
        renderTemplateSwitcher();
        showToast(`Loaded ${TEMPLATES[id].nicheLabel} template`);
      });
    });
  }

  // ---- Preview Renderer ----
  const previewMount = document.getElementById("studio-preview-mount");
  function renderPreview() {
    if (!previewMount) return;
    const preserveState = previewHandle ? previewHandle.getState() : undefined;
    previewHandle = mountQuoteWidget(previewMount, config, {
      preserveState,
      onLeadCaptured: () => {
        updateLeadCountBadge();
        showToast("Test quote saved to Leads Inbox!");
      },
    });
    updateShareOutputs();
  }

  // Viewport switcher (Desktop / Mobile)
  const previewStage = document.getElementById("preview-stage");
  document.querySelectorAll("[data-viewport]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-viewport");
      document.querySelectorAll("[data-viewport]").forEach((b) => b.classList.toggle("active", b === btn));
      previewStage?.classList.toggle("mobile", mode === "mobile");
    });
  });

  // ---- Scalar Field Bindings ----
  const fieldBindings = [
    ["cfg-businessName", "businessName", "text"],
    ["cfg-tagline", "tagline", "text"],
    ["cfg-phone", "phone", "text"],
    ["cfg-brandColor", "brandColor", "color"],
    ["cfg-baseFee", "baseFee", "number"],
    ["cfg-rangeBufferPct", "rangeBufferPct", "number"],
    ["cfg-ctaText", "ctaText", "text"],
    ["cfg-disclaimer", "disclaimer", "text"],
    ["cfg-webhookUrl", "webhookUrl", "text"],
    ["cfg-bookingUrl", "bookingUrl", "text"],
    ["cfg-bookingLabel", "bookingLabel", "text"],
  ];

  function bindStaticFieldsOnce() {
    for (const [elId, key, type] of fieldBindings) {
      const el = document.getElementById(elId);
      if (!el) continue;
      el.addEventListener("input", () => {
        config[key] = type === "number" ? Number(el.value) || 0 : el.value;
        if (key === "brandColor") renderSwatches();
        persistConfig();
        renderPreview();
      });
    }

    const whiteLabelToggle = document.getElementById("cfg-whiteLabel");
    whiteLabelToggle?.addEventListener("change", () => {
      config.showBadge = !whiteLabelToggle.checked;
      persistConfig();
      renderPreview();
    });

    // Reset button
    document.getElementById("btn-reset-template")?.addEventListener("click", () => {
      const tpl = TEMPLATES[config.templateId] || TEMPLATES.cleaning;
      config = clone(tpl);
      persistConfig();
      renderAllBuilderFields();
      renderPreview();
      showToast("Reset to template defaults");
    });

    // Top bar Copy Live Link
    document.getElementById("btn-copy-live-link")?.addEventListener("click", () => {
      copyToClipboard(buildWidgetUrl(config), "Live quote link copied!");
    });

    // Test Webhook button
    document.getElementById("btn-test-webhook")?.addEventListener("click", async () => {
      if (!config.webhookUrl || !/^https?:\/\/.+/.test(config.webhookUrl.trim())) {
        showToast("Enter a valid https:// Formspree or Zapier webhook URL first");
        return;
      }
      showToast("Sending test lead payload...");
      const res = await dispatchWebhook(config.webhookUrl, {
        source: "QuoteDrop Test",
        id: "QD-TEST",
        businessName: config.businessName,
        customerName: "Sarah Jenkins (Test Lead)",
        customerEmail: "sarah.test@example.com",
        customerPhone: "(512) 555-0100",
        tierName: config.tiers[0]?.name || "Standard",
        estimateRange: "$185 – $215",
        _subject: `QuoteDrop Webhook Test — ${config.businessName}`,
      });
      if (res.sent) {
        showToast("Test webhook delivered! Check your email or Zapier inbox.");
      } else {
        showToast("Webhook request failed — double-check the URL.");
      }
    });

    // Add item buttons
    document.getElementById("btn-add-tier")?.addEventListener("click", () => {
      config.tiers.push({
        id: "tier_" + Date.now().toString(36),
        name: "Custom Package",
        description: "Describe what is included",
        multiplier: 1.25,
      });
      persistConfig();
      renderTiersEditor();
      renderPreview();
    });

    document.getElementById("btn-add-unit")?.addEventListener("click", () => {
      config.units.push({
        id: "unit_" + Date.now().toString(36),
        label: "Extra Rooms",
        min: 0,
        max: 10,
        step: 1,
        defaultVal: 1,
        unitPrice: 20,
        suffix: "rooms",
      });
      persistConfig();
      renderUnitsEditor();
      renderPreview();
    });

    document.getElementById("btn-add-freq")?.addEventListener("click", () => {
      config.frequencies.push({
        id: "freq_" + Date.now().toString(36),
        label: "Custom Plan",
        discountPct: 10,
      });
      persistConfig();
      renderFreqEditor();
      renderPreview();
    });

    document.getElementById("btn-add-addon")?.addEventListener("click", () => {
      config.addons.push({
        id: "addon_" + Date.now().toString(36),
        label: "New Add-On",
        price: 30,
      });
      persistConfig();
      renderAddonsEditor();
      renderPreview();
    });
  }

  function renderSwatches() {
    const container = document.getElementById("brand-swatches");
    if (!container) return;
    container.innerHTML = BRAND_SWATCHES.map(
      (hex) => `
      <button type="button" class="color-swatch ${
        sanitizeHexColor(config.brandColor).toLowerCase() === hex ? "active" : ""
      }" style="background-color:${hex};" title="${hex}" data-swatch="${hex}" aria-label="Brand color ${hex}"></button>`
    ).join("");

    container.querySelectorAll("[data-swatch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.brandColor = btn.getAttribute("data-swatch");
        const colorInput = document.getElementById("cfg-brandColor");
        if (colorInput) colorInput.value = config.brandColor;
        renderSwatches();
        persistConfig();
        renderPreview();
      });
    });
  }

  function renderTiersEditor() {
    const wrap = document.getElementById("tiers-editor");
    if (!wrap) return;
    wrap.innerHTML = config.tiers
      .map(
        (t, idx) => `
      <div class="editor-item" data-tier-idx="${idx}">
        <div class="editor-item-row">
          <div class="field">
            <label>Tier Name</label>
            <input class="qd-input" type="text" value="${escapeHtml(t.name)}" data-tier-field="name" />
          </div>
          <div class="field">
            <label>Multiplier (x)</label>
            <input class="qd-input" type="number" step="0.05" min="0.5" value="${Number(
              t.multiplier
            )}" data-tier-field="multiplier" />
          </div>
          ${
            config.tiers.length > 1
              ? `<button type="button" class="btn btn-danger-ghost" data-remove-tier="${idx}">Remove</button>`
              : ""
          }
        </div>
        <div class="field">
          <label>Short Description</label>
          <input class="qd-input" type="text" value="${escapeHtml(t.description || "")}" data-tier-field="description" />
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-tier-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.closest("[data-tier-idx]").getAttribute("data-tier-idx"));
        const field = input.getAttribute("data-tier-field");
        config.tiers[idx][field] = field === "multiplier" ? Number(input.value) || 1 : input.value;
        persistConfig();
        renderPreview();
      });
    });

    wrap.querySelectorAll("[data-remove-tier]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.tiers.splice(Number(btn.getAttribute("data-remove-tier")), 1);
        persistConfig();
        renderTiersEditor();
        renderPreview();
      });
    });
  }

  function renderUnitsEditor() {
    const wrap = document.getElementById("units-editor");
    if (!wrap) return;
    wrap.innerHTML = config.units
      .map(
        (u, idx) => `
      <div class="editor-item" data-unit-idx="${idx}">
        <div class="editor-item-row">
          <div class="field">
            <label>Slider Label</label>
            <input class="qd-input" type="text" value="${escapeHtml(u.label)}" data-unit-field="label" />
          </div>
          <div class="field">
            <label>$ per Unit</label>
            <input class="qd-input" type="number" step="0.005" min="0" value="${Number(
              u.unitPrice
            )}" data-unit-field="unitPrice" />
          </div>
          ${
            config.units.length > 1
              ? `<button type="button" class="btn btn-danger-ghost" data-remove-unit="${idx}">Remove</button>`
              : ""
          }
        </div>
        <div class="editor-item-grid-4">
          <div class="field"><label>Min</label><input class="qd-input" type="number" step="any" value="${
            u.min
          }" data-unit-field="min" /></div>
          <div class="field"><label>Max</label><input class="qd-input" type="number" step="any" value="${
            u.max
          }" data-unit-field="max" /></div>
          <div class="field"><label>Step</label><input class="qd-input" type="number" step="any" value="${
            u.step
          }" data-unit-field="step" /></div>
          <div class="field"><label>Suffix</label><input class="qd-input" type="text" value="${escapeHtml(
            u.suffix || ""
          )}" data-unit-field="suffix" /></div>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-unit-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.closest("[data-unit-idx]").getAttribute("data-unit-idx"));
        const field = input.getAttribute("data-unit-field");
        const isNum = ["unitPrice", "min", "max", "step"].includes(field);
        config.units[idx][field] = isNum ? Number(input.value) : input.value;
        persistConfig();
        renderPreview();
      });
    });

    wrap.querySelectorAll("[data-remove-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.units.splice(Number(btn.getAttribute("data-remove-unit")), 1);
        persistConfig();
        renderUnitsEditor();
        renderPreview();
      });
    });
  }

  function renderFreqEditor() {
    const wrap = document.getElementById("freq-editor");
    if (!wrap) return;
    wrap.innerHTML = config.frequencies
      .map(
        (f, idx) => `
      <div class="editor-item" data-freq-idx="${idx}">
        <div class="editor-item-row">
          <div class="field">
            <label>Frequency Label</label>
            <input class="qd-input" type="text" value="${escapeHtml(f.label)}" data-freq-field="label" />
          </div>
          <div class="field">
            <label>Discount (%)</label>
            <input class="qd-input" type="number" min="0" max="60" value="${Number(
              f.discountPct
            )}" data-freq-field="discountPct" />
          </div>
          <button type="button" class="btn btn-danger-ghost" data-remove-freq="${idx}">Remove</button>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-freq-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.closest("[data-freq-idx]").getAttribute("data-freq-idx"));
        const field = input.getAttribute("data-freq-field");
        config.frequencies[idx][field] = field === "discountPct" ? Number(input.value) || 0 : input.value;
        persistConfig();
        renderPreview();
      });
    });

    wrap.querySelectorAll("[data-remove-freq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.frequencies.splice(Number(btn.getAttribute("data-remove-freq")), 1);
        persistConfig();
        renderFreqEditor();
        renderPreview();
      });
    });
  }

  function renderAddonsEditor() {
    const wrap = document.getElementById("addons-editor");
    if (!wrap) return;
    wrap.innerHTML = config.addons
      .map(
        (a, idx) => `
      <div class="editor-item" data-addon-idx="${idx}">
        <div class="editor-item-row">
          <div class="field">
            <label>Add-On Name</label>
            <input class="qd-input" type="text" value="${escapeHtml(a.label)}" data-addon-field="label" />
          </div>
          <div class="field">
            <label>Flat Price ($)</label>
            <input class="qd-input" type="number" min="0" value="${Number(a.price)}" data-addon-field="price" />
          </div>
          <button type="button" class="btn btn-danger-ghost" data-remove-addon="${idx}">Remove</button>
        </div>
      </div>`
      )
      .join("");

    wrap.querySelectorAll("[data-addon-field]").forEach((input) => {
      input.addEventListener("input", () => {
        const idx = Number(input.closest("[data-addon-idx]").getAttribute("data-addon-idx"));
        const field = input.getAttribute("data-addon-field");
        config.addons[idx][field] = field === "price" ? Number(input.value) || 0 : input.value;
        persistConfig();
        renderPreview();
      });
    });

    wrap.querySelectorAll("[data-remove-addon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        config.addons.splice(Number(btn.getAttribute("data-remove-addon")), 1);
        persistConfig();
        renderAddonsEditor();
        renderPreview();
      });
    });
  }

  function renderAllBuilderFields() {
    for (const [elId, key] of fieldBindings) {
      const el = document.getElementById(elId);
      if (el) el.value = config[key] ?? "";
    }
    const whiteLabelToggle = document.getElementById("cfg-whiteLabel");
    if (whiteLabelToggle) whiteLabelToggle.checked = config.showBadge === false;

    renderSwatches();
    renderTiersEditor();
    renderUnitsEditor();
    renderFreqEditor();
    renderAddonsEditor();
  }

  // ---- Share & Embed Outputs ----
  function updateShareOutputs() {
    const directUrl = buildWidgetUrl(config, { embed: false });
    const embedUrl = buildWidgetUrl(config, { embed: true });
    const embedSnippet = `<iframe id="quotedrop-widget" src="${embedUrl}" style="width:100%;max-width:600px;min-height:820px;border:0;display:block;margin:0 auto;" loading="lazy" title="${escapeHtml(
      config.businessName
    )} Instant Quote Calculator"></iframe>
<script>window.addEventListener("message",function(e){if(e.data&&e.data.type==="quotedrop:resize"){var f=document.getElementById("quotedrop-widget");if(f)f.style.height=(e.data.height+24)+"px";}});</script>`;

    const directBox = document.getElementById("share-direct-url");
    const embedBox = document.getElementById("share-embed-code");
    const openLink = document.getElementById("share-open-live");

    if (directBox) directBox.textContent = directUrl;
    if (embedBox) embedBox.textContent = embedSnippet;
    if (openLink) openLink.href = directUrl;
  }

  document.getElementById("btn-copy-direct")?.addEventListener("click", () => {
    copyToClipboard(buildWidgetUrl(config, { embed: false }), "Direct quote link copied!");
  });

  document.getElementById("btn-copy-embed")?.addEventListener("click", () => {
    const code = document.getElementById("share-embed-code")?.textContent || "";
    copyToClipboard(code, "Website embed code copied!");
  });

  // Quick Prospect Demo Link Generator in Share tab
  const demoBtn = document.getElementById("btn-generate-prospect-demo");
  demoBtn?.addEventListener("click", () => {
    const biz = document.getElementById("prospect-biz-name")?.value.trim();
    const phone = document.getElementById("prospect-biz-phone")?.value.trim();
    const color = document.getElementById("prospect-biz-color")?.value || "#14532d";
    if (!biz) {
      showToast("Enter a prospect business name first");
      return;
    }
    const demoConfig = {
      ...clone(config),
      businessName: biz,
      phone: phone || "",
      brandColor: sanitizeHexColor(color),
    };
    const url = buildWidgetUrl(demoConfig);
    const out = document.getElementById("prospect-demo-output");
    if (out) {
      out.textContent = url;
      out.classList.remove("hidden");
    }
    copyToClipboard(url, `Personalized demo link for ${biz} copied!`);
  });

  // ---- Leads Inbox Tab ----
  function updateLeadCountBadge() {
    const countEl = document.getElementById("leads-tab-count");
    if (countEl) countEl.textContent = String(getLeads().length);
  }

  function renderLeadsTab() {
    const allLeads = getLeads();
    updateLeadCountBadge();

    const search = (document.getElementById("leads-search")?.value || "").toLowerCase().trim();
    const statusFilter = document.getElementById("leads-status-filter")?.value || "all";

    const filtered = allLeads.filter((l) => {
      if (statusFilter !== "all" && (l.status || "new") !== statusFilter) return false;
      if (!search) return true;
      const hay = `${l.customerName} ${l.customerEmail} ${l.customerPhone} ${l.tierName} ${l.businessName} ${l.id}`.toLowerCase();
      return hay.includes(search);
    });

    // KPIs (based on all leads)
    const totalPipeline = allLeads.reduce((s, l) => s + (Number(l.estimateMidpoint) || 0), 0);
    const avgQuote = allLeads.length ? Math.round(totalPipeline / allLeads.length) : 0;
    const bookedCount = allLeads.filter((l) => l.status === "booked").length;

    const setKpi = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    setKpi("kpi-total-leads", String(allLeads.length));
    setKpi("kpi-pipeline-value", formatCurrency(totalPipeline));
    setKpi("kpi-avg-quote", formatCurrency(avgQuote));
    setKpi("kpi-booked-count", String(bookedCount));

    const tbody = document.getElementById("leads-tbody");
    const emptyEl = document.getElementById("leads-empty");
    const tableWrap = document.getElementById("leads-table-wrap");
    if (!tbody || !emptyEl || !tableWrap) return;

    if (filtered.length === 0) {
      tableWrap.classList.add("hidden");
      emptyEl.classList.remove("hidden");
      return;
    }

    tableWrap.classList.remove("hidden");
    emptyEl.classList.add("hidden");

    tbody.innerHTML = filtered
      .map(
        (l) => `
      <tr>
        <td>
          <strong class="mono" style="font-size:0.8rem;">${escapeHtml(l.id)}</strong><br />
          <span style="font-size:0.76rem;color:var(--ink-muted);">${new Date(l.createdAt).toLocaleDateString()}</span>
        </td>
        <td>
          <strong>${escapeHtml(l.customerName)}</strong><br />
          <span style="font-size:0.8rem;color:var(--ink-secondary);">${escapeHtml(l.customerPhone)}</span><br />
          <span style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(l.customerEmail)}</span>
        </td>
        <td>
          <strong>${escapeHtml(l.tierName)}</strong> (${escapeHtml(l.frequencyLabel)})<br />
          <span style="font-size:0.8rem;color:var(--ink-secondary);">${escapeHtml(l.unitSummary)}</span>
          ${
            l.addonsSummary && l.addonsSummary !== "None"
              ? `<br /><span style="font-size:0.76rem;color:var(--brand);">+ ${escapeHtml(l.addonsSummary)}</span>`
              : ""
          }
          ${
            l.notes
              ? `<br /><span style="font-size:0.76rem;color:var(--ink-muted);">Note: ${escapeHtml(l.notes)}</span>`
              : ""
          }
        </td>
        <td class="mono tabular"><strong>${escapeHtml(l.estimateRange)}</strong></td>
        <td>
          <select class="status-select status-${escapeHtml(l.status || "new")}" data-lead-status="${escapeHtml(l.id)}">
            <option value="new" ${(l.status || "new") === "new" ? "selected" : ""}>New</option>
            <option value="contacted" ${l.status === "contacted" ? "selected" : ""}>Contacted</option>
            <option value="booked" ${l.status === "booked" ? "selected" : ""}>Booked</option>
          </select>
        </td>
        <td>
          <button type="button" class="btn btn-danger-ghost" data-delete-lead="${escapeHtml(l.id)}">Delete</button>
        </td>
      </tr>`
      )
      .join("");

    tbody.querySelectorAll("[data-lead-status]").forEach((sel) => {
      sel.addEventListener("change", () => {
        updateLeadStatus(sel.getAttribute("data-lead-status"), sel.value);
        renderLeadsTab();
      });
    });

    tbody.querySelectorAll("[data-delete-lead]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteLead(btn.getAttribute("data-delete-lead"));
        renderLeadsTab();
        showToast("Lead removed");
      });
    });
  }

  document.getElementById("leads-search")?.addEventListener("input", renderLeadsTab);
  document.getElementById("leads-status-filter")?.addEventListener("change", renderLeadsTab);

  document.getElementById("btn-export-csv")?.addEventListener("click", () => {
    const leads = getLeads();
    if (!leads.length) {
      showToast("No leads to export yet — submit a test quote first!");
      return;
    }
    exportLeadsToCsv(leads);
  });

  document.getElementById("btn-load-sample-lead")?.addEventListener("click", () => {
    recordLead({
      id: "QD-" + Math.random().toString(36).slice(2, 6).toUpperCase(),
      createdAt: new Date().toISOString(),
      status: "new",
      businessName: config.businessName,
      templateId: config.templateId,
      customerName: "Megan Holloway",
      customerPhone: "(512) 555-0183",
      customerEmail: "megan.h@example.com",
      notes: "Looking for Thursday mornings, 2 golden retrievers",
      tierName: "Deep First-Time",
      frequencyLabel: "Bi-Weekly",
      unitSummary: "4 bd · 3 ba · 2,400 sq ft",
      addonsSummary: "Inside Oven, Pet Hair Detail",
      estimateRange: "$335 – $390",
      estimateMidpoint: 362,
    });
    renderLeadsTab();
    showToast("Sample house cleaning lead added!");
  });

  // Boot Studio
  bindStaticFieldsOnce();
  renderTemplateSwitcher();
  renderAllBuilderFields();
  renderPreview();
  updateLeadCountBadge();
}

// ============================================================================
// BOOTSTRAP BY PAGE TYPE
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.getAttribute("data-page");
  if (page === "landing") initLandingPage();
  if (page === "studio") initStudioPage();
  if (page === "widget") initWidgetPage();
});
