"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const ranges = [7, 30, 90];
const number = new Intl.NumberFormat("en-US");

type Summary = {
  sessions: number;
  page_views: number;
  product_sessions: number;
  etsy_sessions: number;
  inquiry_sessions: number;
};

type Report = {
  summary: Summary;
  daily: Array<{ day: string; sessions: number; page_views: number }>;
  products: Array<{ product_name: string; views: number; referrals: number; inquiries: number }>;
  sources: Array<{ source: string; sessions: number; page_views: number }>;
  devices: Array<{ device: string; sessions: number }>;
  outbound: Array<{ path: string; clicks: number; sessions: number }>;
  silver: { visits: number; ring_views: number; inquiries: number };
};

const emptyReport: Report = {
  summary: { sessions: 0, page_views: 0, product_sessions: 0, etsy_sessions: 0, inquiry_sessions: 0 },
  daily: [], products: [], sources: [], devices: [], outbound: [], silver: { visits: 0, ring_views: 0, inquiries: 0 },
};

function percent(numerator: number, denominator: number) {
  if (!denominator) return "0%";
  return `${((numerator / denominator) * 100).toFixed(1)}%`;
}

function formatDay(value: string) {
  return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(`${value}T00:00:00Z`));
}

export default function AnalyticsDashboard() {
  const [days, setDays] = useState(30);
  const [report, setReport] = useState<Report>(emptyReport);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/analytics/report?days=${days}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error("Report unavailable");
        return response.json() as Promise<Report>;
      })
      .then(setReport)
      .catch((reason: unknown) => {
        if (!(reason instanceof DOMException && reason.name === "AbortError")) setError(true);
      })
      .finally(() => setLoading(false));
    return () => controller.abort();
  }, [days]);

  const { summary, daily, products, sources, devices, outbound, silver } = report;
  const maxDailySessions = Math.max(1, ...daily.map((row) => Number(row.sessions)));
  const maxSourceSessions = Math.max(1, ...sources.map((row) => Number(row.sessions)));
  const maxOutboundClicks = Math.max(1, ...outbound.map((row) => Number(row.clicks)));
  const funnel = useMemo(() => [
    { label: "Visited the site", value: Number(summary.sessions), rate: "100%" },
    { label: "Viewed a product", value: Number(summary.product_sessions), rate: percent(Number(summary.product_sessions), Number(summary.sessions)) },
    { label: "Visited Etsy listing", value: Number(summary.etsy_sessions), rate: percent(Number(summary.etsy_sessions), Number(summary.sessions)) },
    { label: "Opened an inquiry", value: Number(summary.inquiry_sessions), rate: percent(Number(summary.inquiry_sessions), Number(summary.sessions)) },
  ], [summary]);

  function selectRange(range: number) {
    if (range === days) return;
    setLoading(true);
    setError(false);
    setDays(range);
  }

  return (
    <main className="analytics-shell">
      <header className="analytics-header">
        <Link className="brand" href="/" aria-label="Back to Old Soul Gem"><img className="brand-avatar" src="/old-soul-gem-storefront-logo.png" alt=""/><span><strong>Old Soul Gem</strong><small>Private traffic studio</small></span></Link>
        <div className="analytics-header-actions"><Link href="/checkout-preview">Test checkout</Link><Link href="/">View shop</Link><a href="/signout-with-chatgpt?return_to=%2F">Sign out</a></div>
      </header>

      <section className="analytics-main">
        <div className="analytics-intro">
          <div><p className="eyebrow">Live site intelligence</p><h1>Traffic studio.</h1><p>See how shoppers discover Old Soul Gem and where they move from browsing to buying.</p></div>
          <nav className="range-picker" aria-label="Date range">{ranges.map((range) => <button type="button" key={range} className={range === days ? "is-active" : ""} onClick={() => selectRange(range)}>{range} days</button>)}</nav>
        </div>

        {error ? <section className="analytics-empty"><img className="empty-logo" src="/old-soul-gem-storefront-logo.png" alt=""/><h2>Report temporarily unavailable.</h2><p>The shop remains online. Refresh this page in a moment to reconnect the dashboard.</p><button className="button" type="button" onClick={() => window.location.reload()}>Try again</button></section> : <>
          <section className={loading ? "metric-grid is-loading" : "metric-grid"} aria-label="Headline metrics">
            <article><span>Sessions</span><strong>{number.format(Number(summary.sessions))}</strong><small>Anonymous visits</small></article>
            <article><span>Page views</span><strong>{number.format(Number(summary.page_views))}</strong><small>{(Number(summary.page_views) / Math.max(1, Number(summary.sessions))).toFixed(1)} per session</small></article>
            <article><span>Visited Etsy listing</span><strong>{number.format(Number(summary.etsy_sessions))}</strong><small>{percent(Number(summary.etsy_sessions), Number(summary.sessions))} of sessions</small></article>
            <article><span>Inquiry clicks</span><strong>{number.format(Number(summary.inquiry_sessions))}</strong><small>{percent(Number(summary.inquiry_sessions), Number(summary.sessions))} of sessions</small></article>
          </section>

          {!loading && !Number(summary.sessions) ? <section className="analytics-empty"><img className="empty-logo" src="/old-soul-gem-storefront-logo.png" alt=""/><h2>The tracker is ready.</h2><p>Real visits will begin appearing here now that tracking is live. Your own shop visit counts too, which makes the first check easy.</p><Link className="button" href="/">Visit the shop</Link></section> : !loading && <>
            <section className="analytics-panel traffic-panel"><div className="panel-heading"><div><p className="eyebrow">Traffic trend</p><h2>Daily sessions</h2></div><span>{number.format(Number(summary.sessions))} total sessions</span></div><div className="traffic-chart" aria-label="Daily sessions chart">{daily.map((row) => <div className="traffic-day" key={row.day} title={`${formatDay(row.day)}: ${row.sessions} sessions`}><span style={{ height: `${Math.max(7, (Number(row.sessions) / maxDailySessions) * 100)}%` }}></span><small>{formatDay(row.day)}</small></div>)}</div></section>
            <div className="analytics-two-column">
              <section className="analytics-panel"><div className="panel-heading"><div><p className="eyebrow">Shopping journey</p><h2>Shopping actions</h2></div></div><div className="funnel-list">{funnel.map((item) => <div key={item.label}><div><span>{item.label}</span><strong>{number.format(item.value)} <small>{item.rate}</small></strong></div><i style={{ width: `${Math.max(item.value ? 5 : 0, (item.value / Math.max(1, Number(summary.sessions))) * 100)}%` }} /></div>)}</div></section>
              <section className="analytics-panel"><div className="panel-heading"><div><p className="eyebrow">Discovery</p><h2>Traffic sources</h2></div></div><div className="source-list">{sources.map((row) => <div key={row.source}><span>{row.source}</span><i><b style={{ width: `${(Number(row.sessions) / maxSourceSessions) * 100}%` }} /></i><strong>{number.format(Number(row.sessions))}</strong></div>)}</div></section>
            </div>
            <section className="analytics-panel"><div className="panel-heading"><div><p className="eyebrow">Product interest</p><h2>Pieces shoppers engage with</h2></div></div>{products.length ? <div className="analytics-table-wrap"><table><thead><tr><th>Piece</th><th>Views</th><th>Etsy referrals</th><th>Inquiry clicks</th></tr></thead><tbody>{products.map((row) => <tr key={row.product_name}><td>{row.product_name}</td><td>{number.format(Number(row.views))}</td><td>{number.format(Number(row.referrals))}</td><td>{number.format(Number(row.inquiries))}</td></tr>)}</tbody></table></div> : <p className="panel-empty">Product activity will appear after shoppers open a piece.</p>}</section>
            <section className="analytics-panel outbound-panel"><div className="panel-heading"><div><p className="eyebrow">Social handoff</p><h2>Clicks to your channels</h2></div><span>Instagram, Facebook & Etsy</span></div>{outbound.length ? <div className="source-list">{outbound.map((row) => { const channel = row.path.replace("/outbound/", ""); return <div key={row.path}><span>{channel}</span><i><b style={{ width: `${(Number(row.clicks) / maxOutboundClicks) * 100}%` }} /></i><strong>{number.format(Number(row.clicks))}</strong></div>; })}</div> : <p className="panel-empty">Outbound clicks will appear when visitors continue to Instagram, Facebook, or Etsy.</p>}</section>
            <section className="analytics-panel"><div className="panel-heading"><h2>Sterling silver collection</h2></div><div className="device-grid"><div><span>Collection views</span><strong>{number.format(Number(silver.visits))}</strong></div><div><span>Ring detail views</span><strong>{number.format(Number(silver.ring_views))}</strong></div><div><span>Inquiry clicks</span><strong>{number.format(Number(silver.inquiries))}</strong></div></div></section>
            <section className="analytics-panel device-panel"><div className="panel-heading"><div><p className="eyebrow">Experience</p><h2>Device mix</h2></div></div><div className="device-grid">{devices.map((row) => <div key={row.device}><span>{row.device}</span><strong>{number.format(Number(row.sessions))}</strong><small>{percent(Number(row.sessions), Number(summary.sessions))}</small></div>)}</div></section>
          </>}
        </>}

        <p className="privacy-note">Privacy-first tracking: no customer names, email addresses, card details, or full IP addresses are collected by this dashboard.</p>
      </section>
    </main>
  );
}
