import { rings } from "./sterling-silver/rings";
import type { MetadataRoute } from "next";
import { products, SITE_URL } from "./product-data";

const collectionSlugs = ["wearable-intention", "vintage-finds", "sacred-space"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/sterling-silver`, changeFrequency: "weekly", priority: 0.9 },
    ...rings.map(ring => ({ url: `${SITE_URL}/sterling-silver/${ring.id}`, images: [`${SITE_URL}/sterling-silver/${ring.id}-close-up.webp`] })),
    ...collectionSlugs.map((slug) => ({ url: `${SITE_URL}/collections/${slug}`, lastModified: new Date(), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${product.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [product.image],
    })),
  ];
}
