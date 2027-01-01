import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";
const root = ".next/server/app";
const files = readdirSync(root, { recursive: true }).filter((f) =>
  f.endsWith(".html"),
);
assert(files.includes("index.html"), "Run npm run build first");
const links = new Set();
for (const f of files) {
  const html = readFileSync(join(root, f), "utf8");
  for (const [, raw] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    const { pathname } = new URL(raw, "https://example.org");
    if (pathname.startsWith("/_next/") || pathname.startsWith("/_not-found"))
      continue;
    links.add(pathname);
  }
}
for (const link of links) {
  if (["/contact", "/resume"].includes(link)) continue;
  assert(
    (existsSync(join("public", link)) && link !== "/") ||
      existsSync(join(root, link === "/" ? "index.html" : link + ".html")),
    link,
  );
}
console.log("Verified static internal targets:", links.size);
