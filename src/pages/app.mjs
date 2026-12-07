import {
  button,
  chip,
  esc,
  formatBytes,
  formatDate,
  formatNumber,
  textLink
} from "../components.mjs";

function screenshotsSection(app) {
  if (!Array.isArray(app.screenshots) || app.screenshots.length === 0) return "";
  const items = app.screenshots
    .map(
      (shot) =>
        `<img src="${esc(shot.src)}" alt="${esc(shot.alt)}" loading="lazy" width="${shot.width || 360}" height="${shot.height || 780}">`
    )
    .join("\n    ");
  return `<section class="container detail-section" aria-labelledby="screenshots-title">
  <h2 id="screenshots-title">Screenshots</h2>
  <div class="screenshots">
    ${items}
  </div>
</section>`;
}

export function appPage(ctx, app) {
  const release = ctx.releases[app.slug];
  const size = formatBytes(release.size);
  const updated = formatDate(release.publishedAt);

  const features = app.features
    .map(
      (feature) => `<article class="feature">
  <h3>${esc(feature.title)}</h3>
  <p>${esc(feature.body)}</p>
</article>`
    )
    .join("\n");

  const ledger = app.privacy
    .map(
      (row) =>
        `<div class="ledger-row"><dt>${esc(row.label)}</dt><dd>${esc(row.value)}</dd></div>`
    )
    .join("\n");

  const steps = app.install
    .map(
      (step, index) => `<li class="step">
  <span class="step-num" aria-hidden="true">${index + 1}</span>
  <h3>${esc(step.title)}</h3>
  <p>${esc(step.body)}</p>
</li>`
    )
    .join("\n");

  const locales = app.locales
    .map((locale) => chip(locale.name, { lang: locale.lang, dir: locale.dir || "" }))
    .join("\n      ");

  const body = `<nav class="breadcrumb container" aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li><a href="/apps/">Apps</a></li>
    <li aria-current="page">${esc(app.name)}</li>
  </ol>
</nav>

<section class="detail-hero container">
  <div>
    <p class="eyebrow">Android app</p>
    <h1>${esc(app.name)}</h1>
    <p class="lede">${esc(app.tagline)}</p>
    <div class="detail-chips">
      ${chip(release.tag, { tone: "primary" })}
      ${chip(size)}
      ${chip(app.android)}
    </div>
    <div class="detail-actions">
      ${button({ href: release.downloadUrl, label: "Download APK", iconName: "download", download: true })}
      ${button({ href: app.releasesUrl, label: "All releases", variant: "text", iconName: "external", iconAfter: true, external: true })}
    </div>
    <p class="detail-note">Signed APK · SHA-256 below</p>
  </div>
  <div class="detail-icon" aria-hidden="true">
    <img src="${esc(app.icon)}" alt="" width="132" height="132">
  </div>
</section>

<section class="container detail-section" aria-labelledby="overview-title">
  <h2 id="overview-title">Overview</h2>
  <p>Material Notes is a small, fast notes app for Android. Write notes, organize them into collections and labels, and find them again with search and sorting. Everything is stored on your device, and the app never asks for a permission.</p>
</section>

<section class="container detail-section" aria-labelledby="features-title">
  <h2 id="features-title">What it does</h2>
  <div class="feature-grid">
${features}
  </div>
</section>

<section class="container detail-section" aria-labelledby="privacy-title">
  <h2 id="privacy-title">Privacy ledger</h2>
  <dl class="ledger">
${ledger}
  </dl>
</section>

<section class="container detail-section" aria-labelledby="install-title">
  <h2 id="install-title">Install</h2>
  <ol class="steps">
${steps}
  </ol>
</section>

<section class="container detail-section" aria-labelledby="details-title">
  <h2 id="details-title">Details</h2>
  <dl class="details">
    <div class="detail-row"><dt>Version</dt><dd>${esc(release.tag)}</dd></div>
    <div class="detail-row"><dt>Updated</dt><dd>${esc(updated)}</dd></div>
    <div class="detail-row"><dt>Size</dt><dd>${esc(size)} (${formatNumber(release.size)} bytes)</dd></div>
    <div class="detail-row"><dt>Android</dt><dd>${esc(app.android)} (API ${app.minSdk})</dd></div>
    <div class="detail-row"><dt>Package</dt><dd><code>${esc(app.package)}</code></dd></div>
    <div class="detail-row"><dt>License</dt><dd><a href="${esc(app.licenseUrl)}" rel="noopener">${esc(app.license)}</a></dd></div>
    <div class="detail-row sha"><dt>SHA-256</dt><dd><code>${esc(release.sha256)}</code>
      <details class="verify">
        <summary>Verify the download</summary>
        <p>Run this in the folder where you saved the APK:</p>
        <pre><code>sha256sum ${esc(release.assetName)}</code></pre>
        <p>Compare the output with the SHA-256 above.</p>
      </details>
    </dd></div>
  </dl>
</section>

<section class="container detail-section" aria-labelledby="languages-title">
  <h2 id="languages-title">Languages</h2>
  <p>Fifteen locales ship with the app. Native-speaker review is ongoing.</p>
  <div class="chips">
      ${locales}
  </div>
</section>

${screenshotsSection(app)}

<div class="container">
  <div class="issue-strip">
    <p>Found a bug or want to suggest a change?</p>
    ${textLink({ href: app.issuesUrl, label: "Report an issue", iconName: "external", external: true })}
  </div>
</div>`;

  return {
    path: `/apps/${app.slug}/`,
    file: `apps/${app.slug}/index.html`,
    nav: "apps",
    title: `${app.seoTitle || app.name} — Material Apps`,
    description: app.seoDescription,
    ogImage: app.ogImage,
    ogImageAlt: `${app.name} icon`,
    body,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: app.name,
        operatingSystem: app.android,
        applicationCategory: "ProductivityApplication",
        description: app.tagline,
        url: `${ctx.site.baseUrl}/apps/${app.slug}/`,
        softwareVersion: release.tag,
        datePublished: release.publishedAt,
        fileSize: String(release.size),
        downloadUrl: release.downloadUrl,
        license: app.licenseUrl,
        codeRepository: app.sourceUrl,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD"
        }
      }
    ]
  };
}
