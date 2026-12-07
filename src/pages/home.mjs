import { esc } from "../components.mjs";

export function homePage(ctx) {
  const { site, apps } = ctx;
  const notes = apps.find((app) => app.slug === "notes");

  const body = `<section class="intro">
  <h1>Small, private Android apps.</h1>
  <p>Offline-first tools built with Kotlin and Compose. No accounts, no tracking, no network.</p>
</section>

<a class="feature" href="/apps/">
  <img class="feature-icon" src="${esc(notes.icon)}" alt="" width="48" height="48">
  <span class="feature-body">
    <span class="feature-name">${esc(notes.name)}</span>
    <span class="feature-tagline">${esc(notes.tagline)}</span>
  </span>
  <span class="feature-arrow">View app →</span>
</a>`;

  return {
    path: "/",
    file: "index.html",
    title: "Material Apps — small, private Android apps",
    description: site.description,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: "Material Apps",
        url: site.baseUrl,
        logo: `${site.baseUrl}/assets/icons/material-apps-512.png`,
        sameAs: [site.orgUrl]
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Material Apps",
        url: `${site.baseUrl}/`,
        description: site.description,
        inLanguage: "en"
      }
    ]
  };
}
