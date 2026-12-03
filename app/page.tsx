"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./analytics-client";
import { ETSY_URL, FACEBOOK_URL, INSTAGRAM_URL, products, collections } from "./product-data";
import { rings } from "./sterling-silver/rings";

import { Masthead, StudioFooter, RingCards } from "./editorial";

export default function Home() {
  const [filter, setFilter] = useState("All Pieces");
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
      <Masthead/>
      <div className="edit-wrap">
        <section className="edit-hero">
          <div><p className="overline">The Old Soul Collection</p><h1>Made with intention.<br/>Found with soul.</h1><p>Jewelry with history, character and soul.<br/>Discover pieces that feel uniquely yours.</p><a className="edit-cta" href="#discover">Explore the collection</a></div>
          <a className="framed hero-photo" href="/sterling-silver/green-oval"><img src="/sterling-silver/green-oval-close-up.webp" alt="Green Oval Halo Ring on black velvet" fetchPriority="high"/></a>
        </section>
        <section id="discover" className="edit-section"><p className="overline">Discover our collections</p><h2>Find what calls to you.</h2><div className="edit-collections">
          {[
            ["925 Sterling Silver", "/sterling-silver", "/sterling-silver/iridescent-hearts-close-up.webp"],
            ["Crystal & Reiki Jewelry", "/collections/wearable-intention", products.find(p => p.id === "reiki-charm-bracelet")!.image],
            ["Vintage Finds", "/collections/vintage-finds", products.find(p => p.id === "vintage-crystal-rings")!.image]
          ].map(([name,href,image]) => <a href={href} key={href}><div className="framed"><img src={image} alt="" loading="lazy"/></div><h3>{name}</h3><span className="card-link">Explore collection</span></a>)}
        </div></section>
        <section className="edit-section"><p className="overline">The silver edit</p><h2>Details worth discovering.</h2><RingCards items={rings.slice(0,4)}/></section>
        <aside className="maker-invite"><div><p className="overline">The art of Old Soul Gem</p><h2>Every piece has a story.</h2><p>Handmade and thoughtfully curated by Alejandra in San Antonio.</p></div><a className="edit-cta" href="#story">Meet the maker</a></aside>
      </div>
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

      <StudioFooter/>

    </main>
  );
}
