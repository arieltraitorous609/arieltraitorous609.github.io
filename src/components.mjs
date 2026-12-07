const ESCAPES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
};

export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ESCAPES[character]);
}

const ICONS = {
  download:
    '<path d="M12 3v12m0 0 5-5m-5 5-5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  external:
    '<path d="M14 4h6v6M20 4l-9 9M10 5H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  arrowRight:
    '<path d="M4 12h15m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z" fill="currentColor"/>',
  sun: '<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M19.07 4.93l-1.41 1.42M6.34 17.66l-1.41 1.41" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  check:
    '<path d="m5 12.5 4.5 4.5L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>'
};

export function icon(name, size = 20) {
  const body = ICONS[name];
  if (!body) throw new Error(`Unknown icon: ${name}`);
  return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function formatBytes(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  if (bytes >= 1_000) return `${Math.round(bytes / 1_000)} KB`;
  return `${bytes} B`;
}

export function formatDate(iso) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC"
  }).format(new Date(iso));
}

export function button({
  href,
  label,
  variant = "primary",
  iconName,
  iconAfter = false,
  external = false,
  download = false,
  className = ""
}) {
  const iconMarkup = iconName ? icon(iconName, 18) : "";
  const classes = `btn btn-${variant}${className ? ` ${className}` : ""}`;
  const rel = external ? ' rel="noopener"' : "";
  const downloadAttr = download ? " download" : "";
  return `<a class="${classes}" href="${esc(href)}"${rel}${downloadAttr}>${iconMarkup && !iconAfter ? iconMarkup : ""}<span>${esc(label)}</span>${iconMarkup && iconAfter ? iconMarkup : ""}</a>`;
}

export function textLink({ href, label, iconName = "arrowRight", external = false, className = "" }) {
  const rel = external ? ' rel="noopener"' : "";
  return `<a class="text-link${className ? ` ${className}` : ""}" href="${esc(href)}"${rel}><span>${esc(label)}</span>${icon(iconName, 18)}</a>`;
}

export function chip(text, { tone = "", lang = "", dir = "" } = {}) {
  const classes = `chip${tone ? ` chip-${tone}` : ""}`;
  const langAttr = lang ? ` lang="${esc(lang)}"` : "";
  const dirAttr = dir ? ` dir="${esc(dir)}"` : "";
  return `<span class="${classes}"${langAttr}${dirAttr}>${esc(text)}</span>`;
}

export const PRINCIPLES = [
  {
    number: "01",
    title: "Offline first",
    body: "Your data belongs on your device. There is no sync, no server, and nothing to leak."
  },
  {
    number: "02",
    title: "Zero permissions",
    body: "Material Notes asks for none. No internet, no storage, no notifications. Nothing to grant, nothing to revoke."
  },
  {
    number: "03",
    title: "Tiny by design",
    body: "Stock Material components, vector assets, R8 full mode. Every app stays under 10 MB."
  },
  {
    number: "04",
    title: "Open source",
    body: "GPL-3.0. The source and the release pipeline are public."
  }
];

export function principlesGrid() {
  const cards = PRINCIPLES.map(
    (principle) => `<article class="principle">
  <span class="principle-num" aria-hidden="true">${principle.number}</span>
  <h3>${esc(principle.title)}</h3>
  <p>${esc(principle.body)}</p>
</article>`
  ).join("\n");
  return `<div class="principles-grid">\n${cards}\n</div>`;
}

export function principlesSection() {
  return `<section class="section container" aria-labelledby="principles-title">
  <p class="eyebrow">Principles</p>
  <h2 class="section-heading" id="principles-title">Small on purpose.</h2>
${principlesGrid()}
</section>`;
}

export function appCard(app, release) {
  const meta = [
    app.android,
    formatBytes(release.size),
    app.license
  ];
  return `<article class="app-card">
  <div class="app-icon" aria-hidden="true">
    <img src="${esc(app.icon)}" alt="" width="64" height="64">
  </div>
  <div class="app-card-body">
    <div class="app-title-row">
      <h3>${esc(app.name)}</h3>
      ${chip(release.tag, { tone: "outline" })}
    </div>
    <p class="app-tagline">${esc(app.tagline)}</p>
    <div class="app-meta">
      ${meta.map((item) => `<span>${esc(item)}</span>`).join("")}
    </div>
    <div class="app-actions">
      ${button({ href: release.downloadUrl, label: "Download", iconName: "download", download: true })}
      ${button({ href: `/apps/${app.slug}/`, label: "Details", variant: "tonal" })}
    </div>
  </div>
</article>`;
}

export function readerBand(app) {
  return `<article class="app-reader">
  <div class="reader-tile" aria-hidden="true">
    <span class="reader-bars"><span></span><span></span><span></span></span>
  </div>
  <div>
    <div class="app-title-row">
      <h3>${esc(app.name)}</h3>
      ${chip("In development", { tone: "dev" })}
    </div>
    <p class="reader-line">${esc(app.line)}</p>
  </div>
</article>`;
}

export function statsStrip(appCount, release, permissionCount = 0, license = "GPL-3.0") {
  const stats = [
    { value: String(appCount), label: appCount === 1 ? "App" : "Apps" },
    { value: formatBytes(release.size), label: "APK size" },
    { value: String(permissionCount), label: "Permissions" },
    { value: license, label: "License" }
  ];
  return `<section class="stats-wrap container" aria-label="At a glance">
  <div class="stats">
${stats
  .map(
    (stat) => `    <div class="stat"><span class="stat-value">${esc(stat.value)}</span><span class="stat-label">${esc(stat.label)}</span></div>`
  )
  .join("\n")}
  </div>
</section>`;
}

export function detailRow(label, value) {
  return `<div class="detail-row"><dt>${esc(label)}</dt><dd>${value}</dd></div>`;
}
