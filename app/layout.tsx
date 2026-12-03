import type { Metadata } from "next";
import "./globals.css";
import "./editorial.css";
import { collections, ETSY_URL, FACEBOOK_URL, INSTAGRAM_URL, products, SITE_URL } from "./product-data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Old Soul Gem | Handmade Crystal Jewelry in San Antonio",
    template: "%s | Old Soul Gem",
  },
  description: "Shop handmade crystal jewelry, Reiki-inspired bracelets, natural stone pendants, vintage sterling silver rings, suncatchers, and sacred-space art created and curated in San Antonio, Texas.",
  keywords: [
    "handmade crystal jewelry",
    "San Antonio jewelry artist",
    "Reiki jewelry",
    "vintage gemstone rings",
    "natural stone jewelry",
    "crystal suncatchers",
    "San Antonio handmade jewelry",
    "Reiki crystal bracelets",
    "labradorite pendant",
    "wire wrapped crystal earrings",
    "vintage sterling silver gemstone rings",
    "crystal incense holder",
    "Old Soul Gem",
  ],
  applicationName: "Old Soul Gem",
  authors: [{ name: "Old Soul Gem", url: SITE_URL }],
  creator: "Old Soul Gem",
  publisher: "Old Soul Gem",
  category: "shopping",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Old Soul Gem",
    title: "Old Soul Gem | Handmade Crystal Jewelry in San Antonio",
    description: "Handmade crystal jewelry, wearable art, natural stones, and vintage treasures created and curated with intention.",
    images: [{ url: "/og.png", width: 1730, height: 909, alt: "Old Soul Gem handmade crystal jewelry and vintage treasures" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Old Soul Gem | Handmade Crystal Jewelry",
    description: "Natural stones, wearable art, and vintage treasures created and curated in San Antonio.",
    images: ["/og.png"],
  },
  icons: {
    icon: [{ url: "/old-soul-gem-storefront-logo.png", type: "image/png" }],
    apple: [{ url: "/old-soul-gem-storefront-logo.png", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "OnlineStore"],
        "@id": `${SITE_URL}/#organization`,
        name: "Old Soul Gem",
        url: SITE_URL,
        logo: `${SITE_URL}/old-soul-gem-storefront-logo.png`,
        image: `${SITE_URL}/og.png`,
        description: "Handmade crystal jewelry, wearable art, natural stones, and curated vintage treasures from San Antonio, Texas.",
        founder: { "@type": "Person", name: "Alejandra" },
        areaServed: { "@type": "City", name: "San Antonio" },
        sameAs: [INSTAGRAM_URL, FACEBOOK_URL, ETSY_URL],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Old Soul Gem Collections",
          itemListElement: collections.filter((collection) => collection !== "All Pieces").map((collection) => ({ "@type": "OfferCatalog", name: collection })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "Old Soul Gem",
        description: "Handmade crystal jewelry, wearable art, and vintage treasures from San Antonio, Texas.",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "ItemList",
        name: "Old Soul Gem current collection",
        itemListElement: products.map((product, index) => ({ "@type": "ListItem", position: index + 1, url: `${SITE_URL}/products/${product.id}`, name: product.name })),
      },
    ],
  };

  return <html lang="en"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />{children}</body></html>;
}
