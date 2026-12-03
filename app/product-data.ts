export const SITE_URL = "https://oldsoulgem.com";
export const INSTAGRAM_URL = "https://www.instagram.com/old.soul.gem/";
export const FACEBOOK_URL = "https://www.facebook.com/61580909245542/";
export const ETSY_URL = "https://www.etsy.com/shop/OldSoulGemGND";

export type Product = {
  id: string;
  name: string;
  collection: string;
  category: string;
  etsyListing: string;
  image: string;
  alt: string;
  description: string;
  story: string;
  materials: string;
  keywords: string[];
  variants?: string[];
};

export const products: Product[] = [
  {
    id: "chakra-bracelet-collection",
    etsyListing: "https://www.etsy.com/listing/4442388030",
    name: "Chakra Bracelet Collection",
    collection: "Wearable Intention",
    category: "Handmade Crystal Bracelets",
    image: "https://i.etsystatic.com/61675844/r/il/41de8d/7613754158/il_794xN.7613754158_sixz.jpg",
    alt: "Handmade chakra crystal bracelet collection arranged with tarot cards by Old Soul Gem",
    description: "A root-to-crown collection created for Reiki, meditation, ritual, or simply wearing what feels meaningful.",
    story: "Natural color and texture meet intention. Choose the bracelet that calls to you and make it part of your daily ritual.",
    materials: "Natural crystals · mixed metals · artisan beadwork",
    keywords: ["chakra bracelet", "crystal bracelet", "Reiki jewelry", "meditation bracelet"],
    variants: ["A", "B", "C", "D", "E", "F", "G"],
  },
  {
    id: "reiki-charm-bracelet",
    etsyListing: "https://www.etsy.com/listing/4367898954",
    name: "Reiki Charm Bracelet",
    collection: "Wearable Intention",
    category: "Intuitive Crystal Jewelry",
    image: "https://i.etsystatic.com/61675844/r/il/371bf2/8189172647/il_794xN.8189172647_6sko.jpg",
    alt: "Reiki charged natural crystal charm bracelets handmade by Old Soul Gem",
    description: "A Reiki-charged mystery bracelet combining genuine leather, natural stones, and an intuitive charm selection.",
    story: "Designed around protection, self-love, and intuition, each bracelet is assembled to feel personal from the moment it arrives.",
    materials: "Natural crystals · leather · charms",
    keywords: ["Reiki bracelet", "crystal charm bracelet", "protection jewelry", "intuitive jewelry"],
  },
  {
    id: "found-by-the-sea",
    etsyListing: "https://www.etsy.com/listing/4444485030",
    name: "Found by the Sea",
    collection: "Wearable Intention",
    category: "Shell & Crystal Bracelet Set",
    image: "https://i.etsystatic.com/61675844/r/il/42a8f6/7623679626/il_794xN.7623679626_lxv7.jpg",
    alt: "Layered handmade seashell and natural crystal bracelet set by Old Soul Gem",
    description: "A layered bracelet set filled with shells, soft color, and seaside texture—made to feel collected rather than matched.",
    story: "Every shell and stone adds a different memory to the stack, celebrating the small treasures that carry a sense of place.",
    materials: "Natural seashells · crystals · mixed beadwork",
    keywords: ["seashell bracelet", "crystal bracelet set", "beach jewelry", "layered bracelets"],
  },
  {
    id: "labradorite-pendant",
    etsyListing: "https://www.etsy.com/listing/4356839510",
    name: "Labradorite Pendant",
    collection: "Wearable Intention",
    category: "Natural Stone Necklace",
    image: "https://i.etsystatic.com/61675844/r/il/cebd18/7671315325/il_794xN.7671315325_dptz.jpg",
    alt: "Natural labradorite and black agate pendant necklace by Old Soul Gem",
    description: "A luminous natural-stone pendant with a quiet flash of color and an earthy, grounding presentation.",
    story: "The stone leads this piece. Its shifting light changes with the wearer, so it never looks exactly the same twice.",
    materials: "Labradorite · black agate · cord",
    keywords: ["labradorite pendant", "natural stone necklace", "black agate jewelry", "one of a kind pendant"],
  },
  {
    id: "wire-wrapped-earrings",
    etsyListing: "https://www.etsy.com/listing/4356782794",
    name: "Crystal Drop Earrings",
    collection: "Wearable Intention",
    category: "Handmade Wire-Wrapped Earrings",
    image: "https://i.etsystatic.com/61675844/r/il/5ef969/7671490527/il_794xN.7671490527_kdun.jpg",
    alt: "Handmade wire-wrapped rose quartz amethyst and clear quartz drop earrings",
    description: "Freeform dangling earrings built around rose quartz, clear quartz, amethyst, and hand-shaped wire.",
    story: "No two stones grow alike, so each pair feels related without becoming identical—a small expression of natural balance.",
    materials: "Rose quartz · clear quartz · amethyst · wire",
    keywords: ["crystal drop earrings", "wire wrapped earrings", "rose quartz earrings", "amethyst earrings"],
  },
  {
    id: "vintage-crystal-rings",
    etsyListing: "https://www.etsy.com/listing/4356847237",
    name: "Vintage Crystal Rings",
    collection: "Vintage Finds",
    category: "Curated Sterling Silver",
    image: "https://i.etsystatic.com/61675844/c/1515/1515/249/865/il/df43d8/7190852176/il_600x600.7190852176_c7pm.jpg",
    alt: "Curated vintage sterling silver crystal rings in assorted colors from Old Soul Gem",
    description: "A rotating selection of sterling silver rings, each centered on a crystal with its own old-soul character.",
    story: "These rings arrive with history already inside them. Old Soul Gem gives each one a new chapter and the chance to find the right hand.",
    materials: "925 sterling silver · assorted crystals",
    keywords: ["vintage crystal ring", "sterling silver gemstone ring", "vintage jewelry", "one of a kind ring"],
    variants: ["A", "B", "C", "D"],
  },
  {
    id: "crystal-suncatcher",
    etsyListing: "https://www.etsy.com/listing/4356903799",
    name: "Crystal Suncatcher",
    collection: "Sacred Space",
    category: "Handmade Window Art",
    image: "https://i.etsystatic.com/61675844/r/il/cdeec8/8112892594/il_794xN.8112892594_lcqh.jpg",
    alt: "Handmade star-shaped natural crystal and glass suncatcher window art",
    description: "A star-shaped suncatcher that layers chains, prisms, and small stones into a bright piece of window art.",
    story: "Made for the quiet magic of changing light, this piece brings movement and sparkle into the room throughout the day.",
    materials: "Natural crystals · glass · metal",
    keywords: ["crystal suncatcher", "handmade window art", "prism suncatcher", "crystal home decor"],
  },
  {
    id: "crystal-incense-holder",
    etsyListing: "https://www.etsy.com/listing/4426059663",
    name: "Crystal Incense Holder",
    collection: "Sacred Space",
    category: "Handmade Ritual Object",
    image: "https://i.etsystatic.com/61675844/r/il/56fc0b/7517238840/il_794xN.7517238840_n01w.jpg",
    alt: "Hand-shaped clay incense holders decorated with natural crystals by Old Soul Gem",
    description: "A sculptural clay incense holder with crystals worked directly into the form for altars and everyday ritual.",
    story: "Hand-shaped curves keep the maker's touch visible. Each variation is a small functional artwork with its own crystal pairing.",
    materials: "Hand-shaped clay · natural crystals",
    keywords: ["crystal incense holder", "handmade clay incense holder", "altar decor", "ritual object"],
    variants: ["A", "B", "C", "D", "E"],
  },
];

export const collections = ["All Pieces", "Wearable Intention", "Vintage Finds", "Sacred Space"];
export const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value / 100);
export const getProduct = (id: string) => products.find((product) => product.id === id);
