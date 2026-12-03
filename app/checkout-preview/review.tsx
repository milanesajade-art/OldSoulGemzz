"use client";
import { useRef, useState } from "react";
import { rings } from "../sterling-silver/rings";

export default function CheckoutReview() {
  const [id, setId] = useState(rings[0].id);
  const [card, setCard] = useState("approved");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const attempt = useRef("");
  const ring = rings.find(item => item.id === id)!;

  function reset() { attempt.current = ""; setNotice(""); setComplete(false); }
  async function pay() {
    if (busy || complete) return;
    setBusy(true); setNotice("");
    attempt.current ||= crypto.randomUUID();
    try {
      const response = await fetch("/api/checkout-preview", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({id, card, attempt: attempt.current}) });
      const result = await response.json();
      if (!response.ok) throw new Error("Payment status unavailable. Retry this attempt.");
      const mode = result.mode === "square-sandbox" ? "Square Sandbox" : "Local simulation";
      if (result.status === "completed") { setComplete(true); setNotice(mode + " · Sample payment completed. No order will ship."); }
      else { setNotice(mode + " · Test card declined. Select the approved test card to try again."); attempt.current = ""; }
    } catch { setNotice("Unable to confirm the test payment. Retry this attempt."); }
    finally { setBusy(false); }
  }

  return <><fieldset disabled={busy || complete}><legend>Order details</legend>
    <label>Piece<select value={id} onChange={e => {reset();setId(e.target.value);}}>{rings.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
    <div className="test-summary"><img src={`/sterling-silver/${id}-close-up.webp`} alt=""/><div><strong>{ring.name}</strong><p>Quantity 1 · Sample total $1.00</p></div></div>
    <p>Sample delivery in San Antonio · $0.00 test shipping and tax</p>
    <label>Test card<select value={card} onChange={e => {reset();setCard(e.target.value);}}><option value="approved">Approved card</option><option value="declined">Declined card</option></select></label></fieldset>
    {complete ? <button className="button" onClick={reset}>Start another test</button> : <button className="button" disabled={busy} onClick={pay}>{busy ? "Processing…" : "Test $1.00 payment"}</button>}
    <p role="status">{notice}</p></>;
}
