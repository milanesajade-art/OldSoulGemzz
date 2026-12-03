import { notFound } from "next/navigation";
import { requireChatGPTUser } from "../chatgpt-auth";
import CheckoutReview from "./review";
export const dynamic = "force-dynamic";
export const metadata = { title: "Studio checkout preview", robots: { index: false, follow: false } };

export default async function CheckoutPreview() {
  const user = await requireChatGPTUser("/checkout-preview");
  if (user.email.toLowerCase() !== "wiseguyevents007@gmail.com") notFound();
  return <main className="test-review"><a className="product-brand" href="/">Old Soul Gem</a><h1>Checkout preview</h1>
    <p>Review a sample order with test payment details. No money moves and no jewelry ships.</p><CheckoutReview/></main>;
}
