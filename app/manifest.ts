import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Old Soul Gem",
    short_name: "Old Soul Gem",
    description: "Handmade crystal jewelry, wearable art, and vintage treasures from San Antonio.",
    start_url: "/",
    display: "standalone",
    background_color: "#fbf8f2",
    theme_color: "#17392f",
    icons: [{ src: "/old-soul-gem-storefront-logo.png", sizes: "1254x1254", type: "image/png" }],
  };
}
