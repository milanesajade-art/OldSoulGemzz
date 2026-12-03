import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSTAGRAM_URL, products, SITE_URL } from "../../product-data";

const collectionPages = {
  "wearable-intention": {
    collection: "Wearable Intention",
    title: "Handmade Crystal & Reiki Jewelry in San Antonio",
    description: "Explore handmade crystal bracelets, natural stone pendants, and Reiki-inspired jewelry created by Old Soul Gem in San Antonio, Texas.",
    eyebrow: "Wearable Intention · San Antonio",
    intro: "Small-batch crystal jewelry made for ritual, reflection, gifting, and the simple pleasure of wearing natural materials with character.",
    keywords: ["handmade crystal jewelry San Antonio", "Reiki jewelry", "crystal bracelets", "natural stone pendants"],
  },
  "vintage-finds": {
    collection: "Vintage Finds",
    title: "Vintage Sterling Silver & Gemstone Rings",
    description: "Shop curated vintage sterling silver crystal and gemstone rings from Old Soul Gem in San Antonio, Texas.",
    eyebrow: "Vintage Finds · Curated in San Antonio",
    intro: "Rings with a previous chapter and plenty of character. Each vintage find is selected for its stone, setting, texture, and one-of-a-kind presence.",
    keywords: ["vintage gemstone rings", "sterling silver crystal rings", "vintage jewelry San Antonio", "one of a kind rings"],
  },
  "sacred-space": {
    collection: "Sacred Space",
    title: "Handmade Crystal Suncatchers & Altar Decor",
    description: "Discover handmade crystal suncatchers, incense holders, and meaningful home decor from Old Soul Gem in San Antonio, Texas.",
    eyebrow: "Sacred Space · Handmade in San Antonio",
    intro: "Light-catching window art and small ritual objects made to bring texture, natural stone, and a little daily ceremony into a space that is yours.",
    keywords: ["crystal suncatcher", "handmade incense holder", "altar decor", "crystal home decor"],
  },
} as const;

type Slug = keyof typeof collectionPages;

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(collectionPages).map((slug) => ({ slug }));
}

function getCollection(slug: string) {
  return collectionPages[slug as Slug];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const slug = (await params).slug;
  const page = getCollection(slug);
  if (!page) return {};

  return {
    title: page.title,
    description: page.description,
    keywords: [...page.keywords, "Old Soul Gem", "San Antonio handmade jewelry"],
    alternates: { canonical: `/collections/${slug}` },
    openGraph: { title: page.title, description: page.description, url: `/collections/${slug}` },
  };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const slug = (await params).slug;
  const page = getCollection(slug);
  if (!page) notFound();

  const items = products.filter((product) => product.collection === page.collection);
  const collectionUrl = `${SITE_URL}/collections/${slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Old Soul Gem", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: page.collection, item: collectionUrl },
        ],
      },
      {
        "@type": "CollectionPage",
        "@id": `${collectionUrl}#collection`,
        name: page.title,
        description: page.description,
        url: collectionUrl,
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((product, index) => ({ "@type": "ListItem", position: index + 1, url: `${SITE_URL}/products/${product.id}`, name: product.name })),
        },
      },
    ],
  };

  return (
    <main className="collection-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <header className="collection-header">
        <Link className="product-brand" href="/" aria-label="Old Soul Gem home"><img src="/old-soul-gem-storefront-logo.png" alt=""/><span><strong>Old Soul Gem</strong><small>Handmade &amp; curated in San Antonio</small></span></Link>
        <nav aria-label="Collection navigation"><Link href="/#shop">Shop all</Link><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a></nav>
      </header>

      <section className="collection-hero">
        <p className="eyebrow">{page.eyebrow}</p>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <Link className="button" href="/#shop">Shop all pieces</Link>
      </section>

      <section className="collection-grid-section" aria-label={page.collection}>
        <div className="collection-breadcrumbs"><Link href="/">Home</Link><span>/</span><span>{page.collection}</span></div>
        <div className="collection-product-grid">
          {items.map((product) => <article key={product.id} className="collection-product-card">
            <Link href={`/products/${product.id}`}><img src={product.image} alt={product.alt} /></Link>
            <div><p>{product.category}</p><h2><Link href={`/products/${product.id}`}>{product.name}</Link></h2><p className="collection-product-description">{product.description}</p><div><Link href={`/products/${product.id}`}>View piece</Link></div></div>
          </article>)}
        </div>
      </section>

      <section className="collection-context">
        <p className="eyebrow">Old Soul Gem · San Antonio, Texas</p>
        <h2>Made or found for the connection.</h2>
        <p>{page.description} </p>
        <Link className="text-link" href="/#story">Meet the maker</Link>
      </section>
    </main>
  );
}
