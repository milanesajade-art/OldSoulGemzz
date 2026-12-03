"use client";

import { useEffect, useState } from "react";
import { trackEvent } from "./analytics-client";
import { ETSY_URL } from "./product-data";

export function PageVisit({ id, name }: { id?: string; name?: string }) {
  useEffect(() => {
    trackEvent("page_view");
    if (id) trackEvent("view_product", { productId: id, productName: name });
  }, [id, name]);
  return null;
}

export function ShopAction({ id, name, silver = false, listing }: { id: string; name: string; silver?: boolean; listing?: string }) {
  const [copied, setCopied] = useState(false);
  const message = `Hi Old Soul Gem! I'm interested in the ${name}. Could you confirm ${silver ? "the ring size, face dimensions, condition, " : ""}pricing and availability?`;
  function track(channel: string) {
    trackEvent("outbound_click", { path: `/outbound/${channel}`, productId: id, productName: name });
  }
  return <div className="piece-inquiry">
    {listing ? <a className="button" href={listing} onClick={() => track("etsy-listing")}>Buy on Etsy</a> : <>
      <h2>Ask about this piece</h2>
      <p>Alejandra can help with sizing, condition, and availability.</p>
      <div><button type="button" className="text-link" onClick={async () => {
        try { await navigator.clipboard.writeText(message); setCopied(true); } catch { setCopied(false); }
      }}>{copied ? "Inquiry copied" : "Copy ring inquiry"}</button>
      <a className="button" href="https://ig.me/m/old.soul.gem" onClick={() => track("instagram-inquiry")}>Message on Instagram</a></div>
      {!silver && <a href={ETSY_URL} onClick={() => track("etsy-shop")}>Browse the Etsy shop</a>}
    </>}
  </div>;
}
