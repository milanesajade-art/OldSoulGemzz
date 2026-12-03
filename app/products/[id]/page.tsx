import { PageVisit, ShopAction } from "../../shop-actions";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ETSY_URL, getProduct, INSTAGRAM_URL, products, SITE_URL } from "../../product-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const product = getProduct((await params).id);
  if (!product) return {};
  const canonical = `/products/${product.id}`;

  return {
    title: `${product.name} | ${product.category}`,
    description: `${product.description} ${product.materials.replaceAll(" · ", ", ")}. Handmade or curated by Old Soul Gem in San Antonio, Texas.`,
    keywords: [...product.keywords, product.collection, "Old Soul Gem", "San Antonio handmade jewelry"],
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${product.name} | Old Soul Gem`,
      description: product.description,
      images: [{ url: product.image, alt: product.alt }],
    },
    twitter: { card: "summary_large_image", title: `${product.name} | Old Soul Gem`, description: product.description, images: [product.image] },

  };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const product = getProduct((await params).id);
  if (!product) notFound();

  const productUrl = `${SITE_URL}/products/${product.id}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Old Soul Gem", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: product.collection, item: `${SITE_URL}/#shop` },
          { "@type": "ListItem", position: 3, name: product.name, item: productUrl },
        ],
      },
      {
        "@type": "Product",
        "@id": `${productUrl}#product`,
        name: product.name,
        image: [product.image],
        description: product.description,
        sku: product.id,
        category: product.category,
        material: product.materials,
        brand: { "@type": "Brand", name: "Old Soul Gem" },

      },
    ],
  };
  const shareText = encodeURIComponent(`${product.name} from Old Soul Gem`);
  const shareUrl = encodeURIComponent(productUrl);
  const shareImage = encodeURIComponent(product.image);

  return (
    <main className="product-page">
      <PageVisit id={product.id} name={product.name}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="product-page-header">
        <Link className="product-brand" href="/" aria-label="Old Soul Gem home"><img src="/old-soul-gem-storefront-logo.png" alt=""/><span><strong>Old Soul Gem</strong><small>Handmade & curated in San Antonio</small></span></Link>
        <nav aria-label="Product navigation"><Link href="/#shop">Shop collection</Link><Link href="/#story">Our story</Link><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a></nav>
      </header>

      <div className="product-breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/#shop">{product.collection}</Link><span>/</span><span>{product.name}</span></div>

      <article className="product-detail">
        <div className={product.variants ? "product-detail-media option-image" : "product-detail-media"}><img src={product.image} alt={product.alt} /></div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.collection} · {product.category}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-lead">{product.description}</p>
          <p className="story-quote">{product.story}</p>
          <dl><div><dt>Materials</dt><dd>{product.materials}</dd></div></dl>
          <p>Choose available options and see current pricing on Etsy.</p>
          <ShopAction id={product.id} name={product.name} listing={product.etsyListing}/>
          <p className="product-origin-note">Handmade or thoughtfully curated in San Antonio, Texas. Natural variation makes every Old Soul Gem piece distinct.</p>
          <div className="product-share"><span>Discover & share</span><a href={`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`} target="_blank" rel="noreferrer">Facebook</a><a href={`https://pinterest.com/pin/create/button/?url=${shareUrl}&media=${shareImage}&description=${shareText}`} target="_blank" rel="noreferrer">Pinterest</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a><a href={ETSY_URL} target="_blank" rel="noreferrer">Etsy shop</a></div>
        </div>
      </article>

      <section className="product-page-related"><p className="eyebrow">Continue discovering</p><h2>More pieces with soul.</h2><div>{products.filter((item) => item.id !== product.id).slice(0, 3).map((item) => <Link href={`/products/${item.id}`} key={item.id}><img src={item.image} alt={item.alt} loading="lazy"/><span>{item.collection}</span><strong>{item.name}</strong></Link>)}</div></section>
      <footer className="product-page-footer"><Link className="product-brand is-footer" href="/"><img src="/old-soul-gem-storefront-logo.png" alt=""/><span><strong>Old Soul Gem</strong><small>San Antonio, Texas</small></span></Link><p>Handmade, curated, and sold with soul in San Antonio, Texas.</p><Link href="/#shop">Shop all pieces</Link></footer>
    </main>
  );
}
