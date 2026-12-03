"use client";

import { useState } from "react";
import { INSTAGRAM_URL, products } from "./product-data";
import { rings } from "./sterling-silver/rings";

const navigation = [
  ["Shop all", "/#shop"], ["925 Sterling Silver", "/sterling-silver"],
  ["Crystal & Reiki", "/collections/wearable-intention"], ["Vintage finds", "/collections/vintage-finds"],
  ["Our story", "/#story"], ["Connect", "/#connect"],
];
const pieces = [...rings.map(r => ({ name: r.name, href: "/sterling-silver/" + r.id })),
  ...products.map(p => ({ name: p.name, href: "/products/" + p.id }))];

export function Masthead() {
  const [panel, setPanel] = useState<"menu" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const results = pieces.filter(p => p.name.toLowerCase().includes(query.trim().toLowerCase()));
  return <header className="mast" onKeyDown={e => { if (e.key === "Escape") setPanel(null); }}>
    <div className="ribbon">Handmade &amp; curated · San Antonio, Texas</div>
    <div className="mast-row">
      <button className="mobile-menu" aria-expanded={panel === "menu"} onClick={() => setPanel(panel === "menu" ? null : "menu")}>Menu</button>
      <a className="signature" href="/"><img alt="" width="42" height="42" src="/old-soul-gem-storefront-logo.png"/>Old Soul Gem</a>
      <button className="search-toggle" aria-expanded={panel === "search"} onClick={() => setPanel(panel === "search" ? null : "search")}>Search</button>
    </div>
    <nav className={panel === "menu" ? "mast-nav open" : "mast-nav"} aria-label="Main navigation">{navigation.map(([name, href]) => <a key={href} href={href} onClick={() => setPanel(null)}>{name}</a>)}</nav>
    {panel === "search" && <div className="piece-search"><label>Find a piece<input autoFocus type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Ring, bracelet, pendant…"/></label><ul>{results.map(p => <li key={p.href}><a href={p.href}>{p.name}</a></li>)}</ul>{!results.length && <p>No matching pieces.</p>}</div>}
  </header>;
}

export function StudioFooter() {
  return <footer className="studio-foot"><a href="/" className="signature">Old Soul Gem</a><p>Handmade &amp; curated in San Antonio, Texas</p><nav><a href="/#shop">Shop</a><a href="/#story">Our story</a><a href="/#connect">Contact</a><a href={INSTAGRAM_URL}>Instagram</a></nav><small>© 2026 Old Soul Gem</small></footer>;
}

export function RingCards({ items }: { items: typeof rings }) {
  return <div className="edit-grid">{items.map(r => <a key={r.id} id={r.id} href={"/sterling-silver/" + r.id}>
    <div className="framed"><img src={"/sterling-silver/" + r.id + "-close-up.webp"} alt={r.name} loading="lazy" width="600" height="600"/></div>
    <small>925 sterling silver</small><h3>{r.name}</h3><span className="card-link">View piece</span>
  </a>)}</div>;
}

export function SilverCatalog() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const items = rings.filter(r => (r.name + " " + r.detail).toLowerCase().includes(query.trim().toLowerCase()));
  if (sort === "name") items.sort((a,b) => a.name.localeCompare(b.name));
  return <><div className="catalog-tools"><span aria-live="polite">{items.length} {items.length === 1 ? "piece" : "pieces"}</span><label>Filter <input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Name or detail"/></label><label>Sort <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="name">Name A–Z</option></select></label></div><RingCards items={items}/></>;
}
