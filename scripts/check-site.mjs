import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const html = await readFile("index.html", "utf8");
const script = await readFile("script.js", "utf8");
const css = await readFile("style.css", "utf8");
const ids = [...html.matchAll(/\bid="([^"]+)"/gu)].map((match) => match[1]);
const idSet = new Set(ids);

assert.equal(html.match(/<html\b[^>]*\blang="fr"/u)?.length, 1, "French document language is missing");
assert.equal(idSet.size, ids.length, "HTML IDs must be unique");
assert.match(html, /<link\b[^>]*rel="canonical"/u, "Canonical URL is missing");
assert.match(html, /type="application\/ld\+json"/u, "Structured data is missing");
assert.equal((html.match(/S2BY LA/gu) || []).length, 1, "Required footer signature must appear once");
assert.match(html, /http-equiv="Content-Security-Policy"/u, "Content Security Policy is missing");
assert.match(html, /loading="lazy"/u, "Below-the-fold images should load lazily");

const structuredData = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/u)?.[1];
assert.equal(JSON.parse(structuredData)["@type"], "Organization", "Organization structured data is invalid");
assert.equal((css.match(/\{/gu) || []).length, (css.match(/\}/gu) || []).length, "CSS braces are unbalanced");
assert.doesNotMatch(css, /@import\b/u, "Stylesheets should be linked once from the document head");
assert.match(css, /:focus-visible/u, "Visible keyboard focus styles are missing");

for (const [, target] of html.matchAll(/\bhref="#([^"]+)"/gu)) {
  assert.ok(idSet.has(target), `Anchor target #${target} does not exist`);
}

for (const [, target] of html.matchAll(/\bfor="([^"]+)"/gu)) {
  assert.ok(idSet.has(target), `Label target #${target} does not exist`);
}

for (const [, describedBy] of html.matchAll(/\baria-describedby="([^"]+)"/gu)) {
  for (const target of describedBy.split(/\s+/u)) {
    assert.ok(idSet.has(target), `aria-describedby target #${target} does not exist`);
  }
}

for (const [, source] of html.matchAll(/<(?:script|img)\b[^>]*\bsrc="([^"]+)"/gu)) {
  if (!/^(?:https?:|data:)/u.test(source)) {
    assert.ok(existsSync(resolve(source)), `Missing local asset ${source}`);
  }
}

for (const [, rel, href] of html.matchAll(/<link\b[^>]*\brel="([^"]+)"[^>]*\bhref="([^"]+)"/gu)) {
  if (rel === "stylesheet" || rel === "icon" || rel === "sitemap") {
    assert.ok(existsSync(resolve(href)), `Missing local ${rel}: ${href}`);
  }
}

for (const [, href, rel] of html.matchAll(/<a\b[^>]*\bhref="([^"]+)"[^>]*\btarget="_blank"[^>]*\brel="([^"]+)"/gu)) {
  assert.match(rel, /\bnoopener\b/u, `New-window link lacks noopener: ${href}`);
  assert.match(rel, /\bnoreferrer\b/u, `New-window link lacks noreferrer: ${href}`);
}

assert.doesNotMatch(script, /\binnerHTML\b|\binsertAdjacentHTML\b|\beval\s*\(/u, "Unsafe dynamic HTML or eval found");
assert.match(html, /mailto:sbeldjoudi859@gmail\.com/u, "Contact email is missing");
assert.ok(existsSync("robots.txt"), "robots.txt is missing");
assert.ok(existsSync("sitemap.xml"), "sitemap.xml is missing");

console.log("Static site checks passed.");
