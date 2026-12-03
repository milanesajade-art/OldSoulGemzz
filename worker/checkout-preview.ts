import { rings } from "../app/sterling-silver/rings";

type SandboxEnv = { SQUARE_SANDBOX_ACCESS_TOKEN?: string; SQUARE_SANDBOX_LOCATION_ID?: string };

export async function testCheckout(request: Request, env: SandboxEnv) {
  const respond = (data: object, status = 200) => Response.json(data, {status, headers: {"cache-control": "no-store"}});
  if (request.method !== "POST") return respond({}, 405);
  if (request.headers.get("origin") !== new URL(request.url).origin) return respond({}, 403);
  const body = await request.json().catch(() => null) as {id?: string; attempt?: string; card?: string} | null;
  if (!body || !rings.some(r => r.id === body.id) || !/^[a-f0-9-]{36}$/i.test(body.attempt ?? "") || !["approved","declined"].includes(body.card ?? "")) return respond({}, 400);
  const approved = body.card === "approved";
  const token = env.SQUARE_SANDBOX_ACCESS_TOKEN;
  const location = env.SQUARE_SANDBOX_LOCATION_ID;
  if (!token && !location) return respond({mode:"simulation", status:approved ? "completed" : "declined"});
  if (!token || !location) return respond({error:"Incomplete sandbox setup"}, 503);
  try {
    const response = await fetch("https://connect.squareupsandbox.com/v2/payments", {
      method:"POST", headers: {Authorization:"Bearer " + token,"Square-Version":"2026-11-18","Content-Type":"application/json"},
      body:JSON.stringify({idempotency_key:body.attempt, location_id:location, reference_id:body.id,
        source_id:approved ? "cnon:card-nonce-ok" : "cnon:card-nonce-declined", amount_money:{amount:100,currency:"USD"}})
    });
    const data = await response.json() as {payment?:{status?:string};errors?:{code:string}[]};
    if (response.ok && data.payment?.status === "COMPLETED") return respond({mode:"square-sandbox",status:"completed"});
    if (data.errors?.some(error => error.code === "CARD_DECLINED")) return respond({mode:"square-sandbox",status:"declined"});
  } catch { /* The same attempt can be retried after a transport failure. */ }
  return respond({error:"Sandbox confirmation unavailable"},502);
}
