import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { pageMetadata, noindexRoutes } from "../src/data/navigation.js";
import { articles } from "../src/data/articles.js";

const SITE = "https://www.simplifiedmanagement.in";
const output = resolve(import.meta.dirname, "../../dist");
const ssrDir = resolve(import.meta.dirname, "../dist-ssr");
const { render } = await import(pathToFileURL(resolve(ssrDir, "entry-server.js")).href);

const template = readFileSync(resolve(output, "index.html"), "utf8");
const escape = value => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const routes = { ...pageMetadata, ...Object.fromEntries(articles.map(a => [`/blog/${a.slug}`, [a.title, a.summary]])) };

function headTags(route, title, description) {
  const url = route === "/" ? `${SITE}/` : `${SITE}${route}`;
  const tags = [
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="${route.startsWith("/blog/") ? "article" : "website"}" />`,
    `<meta property="og:site_name" content="Simplified Management" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE}/og-image.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (noindexRoutes.includes(route)) tags.push(`<meta name="robots" content="noindex" />`);
  return tags.join("\n    ");
}

function page(route, title, description, { prerender = true } = {}) {
  const fullTitle = `${title} | Simplified Management`;
  let html = template
    .replace(/<title>.*?<\/title>/s, `<title>${escape(fullTitle)}</title>`)
    .replace(/<meta name="description" content="[^"]*"\s*\/?\s*>/, `<meta name="description" content="${escape(description)}" />`)
    .replace("</head>", `    ${headTags(route, title, description)}\n  </head>`);
  if (prerender) {
    const { html: body, styles } = render(route);
    html = html.replace("</head>", `${styles}\n  </head>`).replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  }
  return html;
}

for (const [route, [title, description]] of Object.entries(routes)) {
  const folder = resolve(output, route.slice(1));
  mkdirSync(folder, { recursive: true });
  writeFileSync(resolve(folder, "index.html"), page(route, title, description));
}

// The 404 page renders in the browser, so it never claims to be another URL.
writeFileSync(resolve(output, "404.html"), template.replace(/<title>.*?<\/title>/s, "<title>Page not found | Simplified Management</title>").replace("</head>", `  <meta name="robots" content="noindex" />\n  </head>`));

const loginFolder = resolve(output, "login");
mkdirSync(loginFolder, { recursive: true });
writeFileSync(resolve(loginFolder, "index.html"), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=https://app.simplifiedmanagement.in/login"><title>Login | Simplified Management</title></head><body><p>Opening your workspace. <a href="https://app.simplifiedmanagement.in/login">Continue to Login</a></p></body></html>');

// Sitemap: every prerendered page except the ones kept out of search.
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(routes)
  .filter(route => !noindexRoutes.includes(route))
  .sort((a, b) => (a === "/" ? -1 : b === "/" ? 1 : a.localeCompare(b)))
  .map(route => `  <url><loc>${route === "/" ? `${SITE}/` : `${SITE}${route}`}</loc><lastmod>${today}</lastmod></url>`);
writeFileSync(resolve(output, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${Object.keys(routes).length} pages, wrote sitemap.xml with ${urls.length} URLs, and the app login redirect.`);
