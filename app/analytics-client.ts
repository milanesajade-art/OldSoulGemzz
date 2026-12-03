type EventName =
  | "page_view"
  | "view_product"
  | "filter_collection"
  | "add_to_cart"
  | "remove_from_cart"
  | "begin_checkout"
  | "outbound_click"
  | "cta_click"
  | "fine_jewelry_view"
  | "fine_jewelry_interest";

type EventDetails = {
  path?: string;
  productId?: string;
  productName?: string;
  variant?: string;
  valueCents?: number;
  itemCount?: number;
};

const SESSION_KEY = "old-soul-gem-analytics-session";

function getSessionId() {
  const existing = window.sessionStorage.getItem(SESSION_KEY);
  if (existing) return existing;

  const created = crypto.randomUUID();
  window.sessionStorage.setItem(SESSION_KEY, created);
  return created;
}

function getTrafficAttribution() {
  const params = new URLSearchParams(window.location.search);
  let referrer = "";

  try {
    referrer = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
  } catch {
    referrer = "";
  }

  return {
    source: params.get("utm_source") || referrer || "Direct",
    medium: params.get("utm_medium") || (referrer ? "referral" : "none"),
    campaign: params.get("utm_campaign") || "",
    referrer,
  };
}

function getDevice() {
  if (window.innerWidth < 768) return "Mobile";
  if (window.innerWidth < 1100) return "Tablet";
  return "Desktop";
}

export function trackEvent(eventName: EventName, details: EventDetails = {}) {
  const payload = {
    eventName,
    sessionId: getSessionId(),
    path: details.path || `${window.location.pathname}${window.location.search}`,
    productId: details.productId,
    productName: details.productName,
    variant: details.variant,
    valueCents: details.valueCents,
    itemCount: details.itemCount,
    device: getDevice(),
    ...getTrafficAttribution(),
  };

  void fetch("/api/analytics", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Analytics should never interrupt shopping.
  });
}
