import {
  appCard,
  button,
  formatBytes,
  principlesSection,
  readerBand,
  statsStrip,
  textLink
} from "../components.mjs";

export function homePage(ctx) {
  const { site, apps, releases } = ctx;
  const released = apps.filter((app) => app.status === "released");
  const notes = apps.find((app) => app.slug === "notes");
  const reader = apps.find((app) => app.slug === "reader");
  const notesRelease = releases.notes;
  const size = formatBytes(notesRelease.size);

  const body = `<section class="hero container">
  <div class="hero-copy">
    <p class="eyebrow">Small, private Android apps</p>
    <h1>Apps that stay on <span class="highlight">your device</span>.</h1>
    <p class="hero-sub">Expressive Android apps built with Kotlin and Compose. No accounts, no analytics, no network. Just small tools that do their job — and nothing else.</p>
    <div class="hero-actions">
      ${button({ href: "/apps/", label: "Browse apps", iconName: "arrowRight", iconAfter: true })}
      ${button({ href: "/privacy/", label: "Read the privacy promise", variant: "tonal" })}
    </div>
  </div>
  <div class="hero-art" aria-hidden="true">
    <div class="hero-tile">
      <img src="/assets/icons/material-apps.svg" alt="" width="200" height="200">
    </div>
    <span class="float-chip chip-perm"><span class="dot"></span>${notes.permissions} ${notes.permissions === 1 ? "permission" : "permissions"}</span>
    <span class="float-chip chip-size">${size}</span>
    <span class="float-chip chip-license">GPL-3.0</span>
  </div>
</section>

${statsStrip(released.length, notesRelease, notes.permissions, notes.license)}

<section class="section container" id="apps" aria-labelledby="apps-title">
  <div class="section-head">
    <div>
      <p class="eyebrow">Available now</p>
      <h2 id="apps-title">Apps</h2>
    </div>
    ${textLink({ href: "/apps/", label: "All apps" })}
  </div>
${appCard(notes, notesRelease)}
${readerBand(reader)}
</section>

${principlesSection()}

<section class="support-strip-wrap container">
  <div class="support-strip">
    <p>The most useful support is free.</p>
    ${textLink({ href: "/support/", label: "Support the apps" })}
  </div>
</section>`;

  return {
    path: "/",
    file: "index.html",
    nav: "home",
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
