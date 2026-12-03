import { rings } from "./rings";
import { PageVisit } from "../shop-actions";
import type { Metadata } from "next";
import { INSTAGRAM_URL } from "../product-data";
import RingGallery from "./ring-gallery";

const description = "Explore rings from the Old Soul Gem 925 sterling silver collection in San Antonio. View each setting up close and in its presentation box.";
export const metadata: Metadata = {
  title: "925 Sterling Silver Jewelry",
  description,
  alternates: { canonical: "/sterling-silver" },
  openGraph: { title: "925 Sterling Silver | Old Soul Gem", description, url: "/sterling-silver", images: ["/sterling-silver/green-oval-close-up.webp"] },
};

export default function SterlingSilver() {
  return <main className="collection-page">
    <PageVisit />
    <header className="collection-header">
      <a className="product-brand" href="/"><img src="/old-soul-gem-storefront-logo.png" alt="" /><span><strong>Old Soul Gem</strong><small>Handmade &amp; curated in San Antonio</small></span></a>
      <nav aria-label="Collection navigation"><a href="/#shop">Shop all</a><a href={INSTAGRAM_URL}>Instagram</a></nav>
    </header>
    <section className="collection-hero silver-heading">
      <h1>925 Sterling Silver</h1>
      <p>Explore sculptural silver bands, iridescent hearts, and cabochons. Select a ring to see its setting up close.</p>
    </section>
    <section className="collection-grid-section" aria-label="Sterling silver rings">
      <div className="collection-product-grid silver-grid">
        {rings.map(ring => <article className="collection-product-card" id={ring.id} key={ring.id}>
          <RingGallery id={ring.id} name={ring.name}/>
          <div><h2>{ring.name}</h2><p className="collection-product-description">{ring.detail}</p><a className="text-link" href={`/sterling-silver/${ring.id}`}>View ring details</a></div>
        </article>)}
      </div>
    </section>
  </main>;
}
