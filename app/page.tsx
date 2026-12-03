"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./analytics-client";
import { ETSY_URL, FACEBOOK_URL, INSTAGRAM_URL, products, collections } from "./product-data";
import { rings } from "./sterling-silver/rings";

const featuredRings = rings.filter(ring => ring.studioDetail);

export default function Home() {
  const [filter, setFilter] = useState("All Pieces");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const legacyId = new URLSearchParams(location.search).get("product");
    if (products.some(product => product.id === legacyId)) {
      location.replace(`/products/${legacyId}`);
      return;
    }
    trackEvent("page_view");
  }, []);
  const visible = products.filter(product => filter === "All Pieces" || product.collection === filter);

  return (
    <main id="top">
      <a className="skip-link" href="#shop">Skip to shop</a>
      <header className="site-header">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label="Old Soul Gem home">
          <img className="brand-avatar" src="/old-soul-gem-storefront-logo.png" alt="" />
          <span><strong>Old Soul Gem</strong><small>Jewelry with history, character, and soul.</small></span>
        </a>
        <nav className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label="Main navigation">
          <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
          <a href="/sterling-silver">925 Sterling Silver</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our Story</a>
          <a href="#connect" onClick={() => setMenuOpen(false)}>Connect</a>
        </nav>
        <button className="menu-button" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen}>{menuOpen ? "Close" : "Menu"}</button>
      </header>

      <section className="salon-hero">
        <div className="salon-intro">
          <p className="salon-kicker">Alejandra’s jewelry studio · San Antonio</p>
          <h1>The Green Oval<br/><em>Halo Ring</em></h1>
          <p>A deep green oval, framed by clear stones that sweep around the band. Come take a closer look.</p>
          <div className="salon-actions"><a className="button" href="/sterling-silver/green-oval">Explore the ring</a><a className="text-link" href="/collections/wearable-intention">Shop handmade jewelry</a></div>
        </div>
        <a className="salon-portrait" href="/sterling-silver/green-oval" aria-label="View the Green Oval Halo Ring">
          <img src="/sterling-silver/green-oval-close-up.webp" width="1254" height="1254" fetchPriority="high" alt="Oval green ring with sweeping clear accents on black velvet"/>
        </a>
      </section>

      <section className="silver-feature" aria-labelledby="featured-rings">
        <div className="section-heading"><h2 id="featured-rings">New in sterling silver</h2><a href="/sterling-silver" className="text-link">Shop all silver rings</a></div>
        <div className="featured-rings">{featuredRings.map(ring => <a key={ring.id} href={`/sterling-silver/${ring.id}`}><img src={`/sterling-silver/${ring.id}-close-up.webp`} width="1254" height="1254" alt="" loading="lazy"/><div className="featured-caption"><h3>{ring.name}</h3><p>{ring.detail}</p></div></a>)}</div>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">The current collection</p><h2>From the Etsy shop</h2></div><p>Explore crystal jewelry, vintage finds, and handmade objects from the Old Soul Gem Etsy collection.</p></div>
        <div className="filters" aria-label="Filter products">
          {collections.map((item) => <button key={item} type="button" onClick={() => { setFilter(item); trackEvent("filter_collection"); }} aria-pressed={filter === item}>{item}</button>)}
        </div>
        <nav className="collection-search-links" aria-label="Shop by collection">
          <span>Explore by collection</span>
          <a href="/sterling-silver">925 Sterling Silver</a>
          <a href="/collections/wearable-intention">Crystal &amp; Reiki jewelry</a>
          <a href="/collections/vintage-finds">Vintage gemstone rings</a>
          <a href="/collections/sacred-space">Crystal home &amp; altar decor</a>
        </nav>
        <div className="product-grid">
          {visible.map((product) => (
            <article className="product-card" key={product.id}>
              <a className="product-image-button" href={`/products/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.alt} loading="lazy" /></a>
              <div className="product-copy"><small>{product.collection}</small><a className="product-title-link" href={`/products/${product.id}`}><h3>{product.name}</h3></a><p>{product.category}</p><a className="text-link" href={`/products/${product.id}`}>View piece</a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="story-section" id="story">
        <div className="story-art"><img src="https://i.etsystatic.com/61675844/r/il/072f72/8205115863/il_794xN.8205115863_al63.jpg" alt="Handmade clay and crystal pendants" loading="lazy"/></div>
        <div className="story-copy"><p className="eyebrow">The maker</p><h2>Meet Alejandra.</h2><p className="story-quote">“Objects can hold meaning, tell stories, and bring beauty into everyday life.”</p><p>Created by Alejandra—an Usui Reiki Master, artist, and maker—Old Soul Gem brings together handmade crystal jewelry, sculptural creations, and carefully chosen vintage finds.</p><p>The process is intuitive and personal. Natural variation stays visible, handmade details keep the creator&apos;s touch, and each piece waits for the person who connects with it.</p></div>
      </section>

      <section className="connect-section" id="connect"><div><p className="eyebrow">Find Old Soul Gem everywhere</p><h2>Visit the studio online.</h2><p>See works in progress and rough-stone arrivals on Instagram, join the conversation on Facebook, and browse the established Etsy shop with 5-star customer reviews.</p><div className="social-proof"><span>San Antonio maker</span><span>Established Etsy shop</span><span>5-star customer reviews</span></div></div><div className="social-links"><a href={`${INSTAGRAM_URL}?utm_source=oldsoulgem.com&utm_medium=website&utm_campaign=social_hub`} target="_blank" rel="noreferrer" onClick={() => trackEvent("outbound_click", { path: "/outbound/instagram" })}><span><b>Instagram</b><small>@old.soul.gem · process, new work & Reels</small></span><i>↗</i></a><a href={`${FACEBOOK_URL}?utm_source=oldsoulgem.com&utm_medium=website&utm_campaign=social_hub`} target="_blank" rel="noreferrer" onClick={() => trackEvent("outbound_click", { path: "/outbound/facebook" })}><span><b>Facebook</b><small>Old Soul Gem · updates & community</small></span><i>↗</i></a><a href={`${ETSY_URL}?utm_source=oldsoulgem.com&utm_medium=website&utm_campaign=etsy_shop`} target="_blank" rel="noreferrer" onClick={() => trackEvent("outbound_click", { path: "/outbound/etsy" })}><span><b>Etsy</b><small>OldSoulGemGND · established shop & reviews</small></span><i>↗</i></a></div></section>

      <footer><div className="brand"><img className="brand-avatar" src="/old-soul-gem-storefront-logo.png" alt=""/><span><strong>Old Soul Gem</strong><small>San Antonio, Texas</small></span></div><div className="footer-social"><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={FACEBOOK_URL} target="_blank" rel="noreferrer">Facebook</a><a href={ETSY_URL} target="_blank" rel="noreferrer">Etsy</a></div><span>© 2026 Old Soul Gem</span></footer>

    </main>
  );
}
