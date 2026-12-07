import { esc, formatBytes } from "../components.mjs";

function readerTile() {
  return `<div class="reader-tile" aria-hidden="true">
      <span></span>
      <span></span>
      <span></span>
    </div>`;
}

export function homePage(ctx) {
  const { site, apps, releases } = ctx;
  const notes = apps.find((app) => app.slug === "notes");
  const reader = apps.find((app) => app.slug === "reader");
  const release = releases.notes || null;

  const releaseDetails = release
    ? `      <p class="meta">
        <a href="${esc(release.htmlUrl)}">${esc(release.tag)}</a>
        <span aria-hidden="true">·</span>
        <span>${esc(formatBytes(release.size))}</span>
        <span aria-hidden="true">·</span>
        <span>${esc(notes.android)}</span>
      </p>
      <details class="checksum">
        <summary>SHA-256</summary>
        <code>${esc(release.sha256)}</code>
      </details>`
    : `      <p class="meta">No release available right now. <a href="${esc(notes.releasesUrl)}">Releases on GitHub</a></p>`;

  const downloadAction = release
    ? `      <a class="button" href="${esc(release.downloadUrl)}">Download APK</a>\n`
    : "";

  const body = `<section class="intro">
  <h1>Small, private Android apps.</h1>
  <p>Offline-first tools built with Kotlin and Compose. No accounts, no tracking, no network.</p>
</section>

<ul class="apps">
  <li class="app-row">
    <img class="app-icon" src="${esc(notes.icon)}" alt="" width="56" height="56">
    <div class="app-body">
      <h2>${esc(notes.name)}</h2>
      <p class="tagline">${esc(notes.tagline)}</p>
${releaseDetails}
    </div>
    <div class="app-actions">
${downloadAction}      <a class="text-link" href="${esc(notes.sourceUrl)}" rel="noopener">Source</a>
    </div>
  </li>
  <li class="app-row app-row--plain">
    ${readerTile()}
    <div class="app-body">
      <h2>${esc(reader.name)}</h2>
      <p class="tagline">${esc(reader.tagline)}</p>
      <p class="meta">${esc(reader.line)}</p>
    </div>
  </li>
</ul>`;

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
