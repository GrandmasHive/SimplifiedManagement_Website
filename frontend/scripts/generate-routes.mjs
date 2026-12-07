import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { pageMetadata } from "../src/data/navigation.js";
import { articles } from "../src/data/articles.js";

const output = resolve(import.meta.dirname, "../../dist");
const template = readFileSync(resolve(output, "index.html"), "utf8");
const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const routes = { ...pageMetadata, ...Object.fromEntries(articles.map(a => [`/blog/${a.slug}`, [a.title, a.summary]])) };
for (const [route, [title, description]] of Object.entries(routes)) {
  const html = template.replace(/<title>.*?<\/title>/s, `<title>${escape(title)} | Simplified Management</title>`).replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escape(description)}" />`);
  const folder = resolve(output, route.slice(1));
  mkdirSync(folder, { recursive: true });
  writeFileSync(resolve(folder, "index.html"), html);
}
writeFileSync(resolve(output, "404.html"), template.replace(/<title>.*?<\/title>/s, "<title>Page not found | Simplified Management</title>"));
const loginFolder = resolve(output, "login");
mkdirSync(loginFolder, { recursive: true });
writeFileSync(resolve(loginFolder, "index.html"), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="refresh" content="0;url=https://app.simplifiedmanagement.in/login"><title>Login | Simplified Management</title></head><body><p>Opening your workspace. <a href="https://app.simplifiedmanagement.in/login">Continue to Login</a></p></body></html>');
// Sitemap: every generated page, so Google can find them all.
const SITE = "https://www.simplifiedmanagement.in";
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(routes)
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)))
  .map(route => `  <url><loc>${route === "/" ? `${SITE}/` : `${SITE}${route}`}</loc><lastmod>${today}</lastmod></url>`);
writeFileSync(resolve(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`Generated ${Object.keys(routes).length} page entries, sitemap.xml and app login redirect.`);
