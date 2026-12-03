import { Masthead, StudioFooter } from "../../editorial";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageVisit, ShopAction } from "../../shop-actions";
import { rings } from "../rings";
import RingGallery from "../ring-gallery";

type Props = { params: Promise<{ id: string }> };
export const generateStaticParams = () => rings.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const ring = rings.find(item => item.id === id);
  if (!ring) return {};
  const title = ring.name + " in 925 Sterling Silver";
  const url = "/sterling-silver/" + id;
  const images = [url + "-close-up.webp"];
  return { title, description: ring.detail, alternates: { canonical: url }, openGraph: { title, description: ring.detail, url, images }, twitter: { card: "summary_large_image", title, description: ring.detail, images } };
}

export default async function RingPage({ params }: Props) {
  const { id } = await params;
  const ring = rings.find(item => item.id === id);
  if (!ring) notFound();
  return <main className="product-page">
    <PageVisit id={id} name={ring.name}/>
    <Masthead/>
    <p className="edit-wrap crumb"><a href="/">Home</a> / <a href="/sterling-silver">925 sterling silver</a> / {ring.name}</p><article className="product-detail"><RingGallery id={id} name={ring.name} original/>
      <div className="product-detail-copy"><p className="eyebrow">925 Sterling Silver</p><h1>{ring.name}</h1><p className="product-detail-lead">{ring.detail}</p>
      <details open><summary>Materials &amp; measurements</summary><dl aria-label="Ring details">
        <div><dt>Price</dt><dd>Price on request</dd></div>
        <div><dt>US ring size</dt><dd>Awaiting measurement</dd></div>
        <div><dt>Face dimensions</dt><dd>Awaiting measurement</dd></div>
        <div><dt>Condition</dt><dd>Details to follow</dd></div>
      </dl></details>
      <ShopAction id={id} name={ring.name} silver/></div>
    </article>
  <section className="edit-wrap edit-section"><h2>Related pieces</h2><a className="edit-cta" href="/sterling-silver">View the collection</a></section><StudioFooter/></main>;
}
