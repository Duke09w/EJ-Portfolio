// Test rendered documents because CSP nonces require a new response per request.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const base = new URL(process.env.TEST_URL || "http://127.0.0.1:3000");
assert(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname));
const ids = JSON.parse(readFileSync("app/portfolio.json")).projects.map(
  (p) => p.id,
);
const paths = new Set([
  "/",
  "/privacy",
  "/resume",
  "/contact",
  "/projects",
  "/lab",
  "/journal",
  ...ids.map((id) => "/projects/" + id),
]);
const nonces = new Set();
const anchors = [];
const docs = new Map();
for (const path of paths) {
  const res = await fetch(new URL(path, base), { redirect: "error" });
  assert(res.ok, path + " " + res.status);
  if (!res.headers.get("content-type")?.includes("text/html")) continue;
  const html = await res.text();
  docs.set(path, html);
  const policy = res.headers.get("content-security-policy") || "";
  const nonce = policy.match(/'nonce-([^']+)'/)?.[1];
  assert(
    nonce && !nonces.has(nonce) && html.includes('nonce="' + nonce + '"'),
    path + " CSP nonce",
  );
  nonces.add(nonce);
  for (const [, v] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    if (!v.startsWith("/") && !v.startsWith("#")) continue;
    const url = new URL(v.replaceAll("&amp;", "&"), new URL(path, base));
    assert.equal(url.origin, base.origin);
    if (url.pathname.startsWith("/_next/")) continue;
    paths.add(url.pathname);
    if (url.hash) anchors.push([url.pathname, url.hash.slice(1)]);
  }
}
for (const [path, anchor] of anchors)
  assert(docs.get(path)?.includes('id="' + anchor + '"'), path + "#" + anchor);
console.log(
  "Verified local paths, fragment references and nonces",
  paths.size,
  anchors.length,
  nonces.size,
);
