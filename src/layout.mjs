import { readFileSync } from "node:fs";
import { esc, icon } from "./components.mjs";

const themeInit = readFileSync(new URL("./static/theme-init.js", import.meta.url), "utf8").trim();

const NAV_ITEMS = [
  { key: "apps", href: "/apps/", label: "Apps" },
  { key: "privacy", href: "/privacy/", label: "Privacy" },
  { key: "about", href: "/about/", label: "About" },
  { key: "contact", href: "/contact/", label: "Contact" },
  { key: "support", href: "/support/", label: "Support" }
];

function navMarkup(active) {
  return `<nav class="site-nav" aria-label="Primary">
  <ul>
${NAV_ITEMS.map(
  (item) =>
    `    <li><a href="${item.href}"${item.key === active ? ' aria-current="page"' : ""}>${item.label}</a></li>`
).join("\n")}
  </ul>
</nav>`;
}

function footerMarkup(site) {
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="/">
          <img src="/assets/icons/material-apps.svg" alt="" width="28" height="28">
          <span>${esc(site.name)}</span>
        </a>
        <p class="footer-line">${esc(site.tagline)}</p>
      </div>
      <div class="footer-col">
        <h2>Site</h2>
        <ul class="footer-links">
          <li><a href="/">Home</a></li>
          <li><a href="/apps/">Apps</a></li>
          <li><a href="/privacy/">Privacy</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/contact/">Contact</a></li>
          <li><a href="/support/">Support</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h2>Projects</h2>
        <ul class="footer-links">
          <li><a href="https://github.com/material-apps/material-notes" rel="noopener">Material Notes</a></li>
          <li><a href="https://github.com/material-apps/material-notes/releases" rel="noopener">Releases</a></li>
          <li><a href="https://github.com/material-apps/material-notes/issues" rel="noopener">Issues</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2026 Material Apps · GPL-3.0 · No cookies. No analytics. No third-party scripts.</p>
      <a href="${esc(site.sourceUrl)}" rel="noopener">Site source ${icon("external", 16)}</a>
    </div>
  </div>
</footer>`;
}

export function layout(ctx, page) {
  const { site } = ctx;
  const canonical = `${site.baseUrl}${page.path}`;
  const robots = page.indexable === false ? '  <meta name="robots" content="noindex">\n' : "";
  const ogImage = `${site.baseUrl}${page.ogImage || "/assets/icons/material-apps-512.png"}`;
  const ogTitle = page.title;
  const ogDescription = page.description;
  const jsonLd = page.jsonLd
    ? (Array.isArray(page.jsonLd) ? page.jsonLd : [page.jsonLd])
        .map(
          (item) =>
            `  <script type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`
        )
        .join("\n")
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
  <link rel="canonical" href="${esc(canonical)}">
${robots}  <meta name="theme-color" content="#FDF8FF" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0F0D13" media="(prefers-color-scheme: dark)">
  <meta property="og:site_name" content="${esc(site.name)}">
  <meta property="og:type" content="${esc(page.ogType || "website")}">
  <meta property="og:title" content="${esc(ogTitle)}">
  <meta property="og:description" content="${esc(ogDescription)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:image" content="${esc(ogImage)}">
  <meta property="og:image:alt" content="${esc(page.ogImageAlt || `${site.name} mark`)}">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(ogTitle)}">
  <meta name="twitter:description" content="${esc(ogDescription)}">
  <meta name="twitter:image" content="${esc(ogImage)}">
  <link rel="icon" href="/assets/icons/material-apps.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/icons/material-apps-96.png" sizes="96x96" type="image/png">
  <link rel="apple-touch-icon" href="/assets/icons/material-apps-192.png">
  <link rel="preload" href="/assets/fonts/roboto-flex-latin.woff2" as="font" type="font/woff2" crossorigin>
  <script>${themeInit}</script>
  <link rel="stylesheet" href="/styles.css">
  <noscript><style>.theme-toggle{display:none}</style></noscript>
  <script src="/app.js" defer></script>
${jsonLd}
</head>
<body${page.bodyClass ? ` class="${esc(page.bodyClass)}"` : ""}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header">
    <div class="header-inner">
      <a class="brand" href="/">
        <img src="/assets/icons/material-apps.svg" alt="" width="28" height="28">
        <span>${esc(site.name)}</span>
      </a>
${navMarkup(page.nav)}
      <button class="theme-toggle" type="button" data-theme-toggle aria-label="Toggle dark theme" title="Toggle dark theme">
        <span class="icon-moon">${icon("moon", 20)}</span>
        <span class="icon-sun">${icon("sun", 20)}</span>
      </button>
    </div>
  </header>
  <main id="main" tabindex="-1">
${page.body}
  </main>
${footerMarkup(site)}
</body>
</html>`;
}
