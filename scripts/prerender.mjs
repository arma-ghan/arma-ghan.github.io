/**
 * Writes every page as real HTML after the build, so GitHub Pages answers each
 * address with 200 and its own title, description and share image.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const { render, pageMeta, projects, siteConfig, siteUrl } = await import(
  pathToFileURL("dist-ssr/entry-server.js").href
);
const template = readFileSync("dist/index.html", "utf8");
const font = readdirSync("dist/assets").find((f) => /Geist.*\.woff2$/.test(f));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function page(route, { lost = false } = {}) {
  const meta = lost
    ? { title: `Page not found, ${siteConfig.name}`, description: siteConfig.intro, image: "/og/home.jpg" }
    : pageMeta(route);
  const url = siteUrl + route;
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteUrl,
    jobTitle: "Designer",
    affiliation: { "@type": "CollegeOrUniversity", name: "Delhi Technological University" },
    sameAs: [siteConfig.linkedin.href, siteConfig.instagram.href],
  };
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    lost ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    font && `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${siteUrl}${meta.image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    route === "/" && !lost && `<script type="application/ld+json">${JSON.stringify(person)}</script>`,
  ].filter(Boolean).join("\n    ");
  return template
    .replace("<!--head-->", () => head)
    .replace('<div id="root"><!--app--></div>', () =>
      `<div id="root"${lost ? "" : ` data-route="${route}"`}>${render(route)}</div>`);
}

const routes = ["/", "/about/", "/resume/", ...projects.map((p) => `/projects/${p.slug}/`), "/projects/graphic-design/"];
for (const route of routes) {
  const file = `dist${route}index.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page(route));
}
writeFileSync("dist/404.html", page("/404", { lost: true }));
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${siteUrl}${r}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages and 404.html`);
