import type { MetadataRoute } from "next";
import { SITE_URL } from "./product-data";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/analytics", "/api/", "/gold-reserve"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
