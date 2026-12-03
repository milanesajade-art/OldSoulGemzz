import { testCheckout } from "./checkout-preview";
/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";

interface Env {
  SQUARE_SANDBOX_ACCESS_TOKEN?: string;
  SQUARE_SANDBOX_LOCATION_ID?: string;
  ASSETS: Fetcher;
  DB: D1Database;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

const ANALYTICS_ADMIN_EMAIL = "wiseguyevents007@gmail.com";
const allowedAnalyticsEvents = new Set([
  "page_view", "view_product", "filter_collection", "add_to_cart",
  "remove_from_cart", "begin_checkout", "outbound_click", "cta_click",
  "fine_jewelry_view", "fine_jewelry_interest",
]);

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : null;

const wholeNumber = (value: unknown, max: number) =>
  typeof value === "number" && Number.isFinite(value)
    ? Math.max(0, Math.min(Math.round(value), max))
    : null;

async function recordAnalyticsEvent(request: Request, env: Env) {
  const origin = request.headers.get("origin");
  if (!origin || new URL(origin).host !== new URL(request.url).host) {
    return Response.json({ ok: false }, { status: 403 });
  }
  if (Number(request.headers.get("content-length") || 0) > 8_192) {
    return Response.json({ ok: false }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  const eventName = clean(body.eventName, 40);
  const sessionId = clean(body.sessionId, 80);
  const path = clean(body.path, 300);
  if (!eventName || !allowedAnalyticsEvents.has(eventName) || !sessionId || !path) {
    return Response.json({ ok: false }, { status: 400 });
  }

  await env.DB.prepare(`
    INSERT INTO analytics_events (
      id, occurred_at, session_id, event_name, path, product_id, product_name,
      variant, value_cents, item_count, source, medium, campaign, referrer, device
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).bind(
    crypto.randomUUID(), Date.now(), sessionId, eventName, path,
    clean(body.productId, 100), clean(body.productName, 160), clean(body.variant, 20),
    wholeNumber(body.valueCents, 100_000_000), wholeNumber(body.itemCount, 1_000),
    clean(body.source, 120), clean(body.medium, 80), clean(body.campaign, 160),
    clean(body.referrer, 200), clean(body.device, 20),
  ).run();

  return Response.json({ ok: true }, { status: 202 });
}

async function analyticsReport(request: Request, env: Env) {
  const email = request.headers.get("oai-authenticated-user-email")?.toLowerCase();
  if (email !== ANALYTICS_ADMIN_EMAIL) {
    return Response.json({ ok: false }, { status: 403 });
  }

  const requestedDays = Number(new URL(request.url).searchParams.get("days") || 30);
  const days = [7, 30, 90].includes(requestedDays) ? requestedDays : 30;
  const since = Date.now() - days * 24 * 60 * 60 * 1000;
  const [summary, daily, products, sources, devices, outbound, silver] = await env.DB.batch([
    env.DB.prepare(`SELECT COUNT(DISTINCT session_id) AS sessions, SUM(CASE WHEN event_name = 'page_view' THEN 1 ELSE 0 END) AS page_views, COUNT(DISTINCT CASE WHEN event_name = 'view_product' THEN session_id END) AS product_sessions, COUNT(DISTINCT CASE WHEN path = '/outbound/etsy-listing' AND event_name = 'outbound_click' THEN session_id END) AS etsy_sessions, COUNT(DISTINCT CASE WHEN path = '/outbound/instagram-inquiry' AND event_name = 'outbound_click' THEN session_id END) AS inquiry_sessions FROM analytics_events WHERE occurred_at >= ?`).bind(since),
    env.DB.prepare(`SELECT strftime('%Y-%m-%d', occurred_at / 1000, 'unixepoch') AS day, COUNT(DISTINCT session_id) AS sessions, SUM(CASE WHEN event_name = 'page_view' THEN 1 ELSE 0 END) AS page_views FROM analytics_events WHERE occurred_at >= ? GROUP BY day ORDER BY day ASC`).bind(since),
    env.DB.prepare(`SELECT product_name, SUM(CASE WHEN event_name = 'view_product' THEN 1 ELSE 0 END) AS views, SUM(CASE WHEN event_name = 'outbound_click' AND path = '/outbound/etsy-listing' THEN 1 ELSE 0 END) AS referrals, SUM(CASE WHEN event_name = 'outbound_click' AND path = '/outbound/instagram-inquiry' THEN 1 ELSE 0 END) AS inquiries FROM analytics_events WHERE occurred_at >= ? AND product_name IS NOT NULL AND product_name != '' GROUP BY product_name ORDER BY views DESC, referrals DESC LIMIT 30`).bind(since),
    env.DB.prepare(`SELECT COALESCE(NULLIF(source, ''), 'Direct') AS source, COUNT(DISTINCT session_id) AS sessions, SUM(CASE WHEN event_name = 'page_view' THEN 1 ELSE 0 END) AS page_views FROM analytics_events WHERE occurred_at >= ? GROUP BY source ORDER BY sessions DESC LIMIT 8`).bind(since),
    env.DB.prepare(`SELECT COALESCE(NULLIF(device, ''), 'Unknown') AS device, COUNT(DISTINCT session_id) AS sessions FROM analytics_events WHERE occurred_at >= ? GROUP BY device ORDER BY sessions DESC`).bind(since),
    env.DB.prepare(`SELECT path, COUNT(*) AS clicks, COUNT(DISTINCT session_id) AS sessions FROM analytics_events WHERE occurred_at >= ? AND event_name = 'outbound_click' GROUP BY path ORDER BY clicks DESC`).bind(since),
    env.DB.prepare(`SELECT SUM(event_name = 'page_view' AND path = '/sterling-silver') AS visits, SUM(event_name = 'view_product' AND path LIKE '/sterling-silver/%') AS ring_views, SUM(event_name = 'outbound_click' AND path = '/outbound/instagram-inquiry') AS inquiries FROM analytics_events WHERE occurred_at >= ?`).bind(since),
  ]);

  return Response.json({
    summary: summary.results[0] || { sessions: 0, page_views: 0, product_sessions: 0, etsy_sessions: 0, inquiry_sessions: 0 },
    daily: daily.results,
    products: products.results,
    sources: sources.results,
    devices: devices.results,
    outbound: outbound.results,
    silver: silver.results[0],
  });
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/checkout-preview") {
      if (request.headers.get("oai-authenticated-user-email")?.toLowerCase() !== ANALYTICS_ADMIN_EMAIL) return new Response(null, {status:403});
      return testCheckout(request, env);
    }

    if (url.pathname === "/api/analytics" && request.method === "POST") {
      return recordAnalyticsEvent(request, env);
    }

    if (url.pathname === "/api/analytics/report" && request.method === "GET") {
      return analyticsReport(request, env);
    }

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    return handler.fetch(request, env, ctx);
  },
};

export default worker;
