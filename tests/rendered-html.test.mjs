import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import worker from "../dist/server/index.js";

const env = { ASSETS: { fetch: async () => new Response(null, {status: 404}) } };
const context = { waitUntil() {}, passThroughOnException() {} };
async function render(path) {
  const response = await worker.fetch(new Request("http://localhost" + path, {headers:{accept:"text/html"}}), env, context);
  assert.equal(response.status, 200, path);
  return response.text();
}

test("editorial navigation and all original product routes render", async () => {
  const home = await render("/");
  assert.match(home, /Made with intention/);
  const silver = await render("/sterling-silver");
  const paths = (html, prefix) => new Set([...html.matchAll(new RegExp('href="(' + prefix + '/[a-z-]+)"', 'g'))].map(m => m[1]));
  const rings = paths(silver, "/sterling-silver");
  const products = paths(home, "/products");
  assert.equal(rings.size, 7);
  assert.equal(products.size, 8);
  for (const path of rings) {
    const html = await render(path);
    assert.match(html, /Price on request/);
    assert.ok(html.includes(path + "-close-up.webp"));
    for (const match of html.matchAll(/src="(\/sterling-silver\/[^"]+\.webp)"/g)) {
      assert.ok((await readFile(new URL("../public" + match[1], import.meta.url))).length > 0);
    }
  }
  for (const path of products) assert.match(await render(path), /https:\/\/www.etsy.com\/listing\//);
  for (const path of paths(home, "/collections")) await render(path);
});

test("anonymous checkout requests require authorization", async () => {
  const response = await worker.fetch(new Request("http://localhost/api/checkout-preview",{method:"POST"}),env,context);
  assert.equal(response.status,403);
});
