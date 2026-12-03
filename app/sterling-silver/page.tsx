import { rings } from "./rings";
import { PageVisit } from "../shop-actions";
import type { Metadata } from "next";
import { INSTAGRAM_URL } from "../product-data";
import { Masthead, StudioFooter, SilverCatalog } from "../editorial";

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
    <Masthead/><div className="edit-wrap"><section className="silver-mast"><div><p className="overline">The sterling silver edit</p><h1>925 Sterling Silver</h1><p>Distinctive settings. Natural character.<br/>Find the piece that speaks to you.</p></div><div className="framed"><img src="/sterling-silver/clear-trio-studio.webp" alt="Clear Trio Ring in its studio setting"/></div></section>
    <p className="crumb"><a href="/">Home</a> / 925 sterling silver</p><SilverCatalog/>
    <section className="edit-section"><h2>A closer look at every detail</h2><p>Browse each piece for its setting, side profile and available details.</p><a className="edit-cta" href="/#shop">Explore all jewelry</a></section></div><StudioFooter/></main>;
}
