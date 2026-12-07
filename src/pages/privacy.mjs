export function privacyPage(ctx) {
  const body = `<section class="page-head">
  <h1>Privacy</h1>
</section>

<article class="prose">
  <p class="page-meta">Effective December 7, 2026</p>
  <p>This policy covers the Material Apps website and every app published by Material Apps. App-specific details are below.</p>

  <h2>The short version</h2>
  <p>No accounts, no analytics, no advertising, no cookies, no tracking. The apps are offline by default.</p>

  <h2>This website</h2>
  <p>The site is static HTML generated when it is built and served by GitHub Pages. It has no executable JavaScript, no cookies, and no analytics. Fonts, styles, and images come from this domain.</p>
  <p>GitHub Pages may log requests such as IP address and user agent under the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener">GitHub Privacy Statement</a>. Links to X, Discord, Buy Me a Coffee, GitHub, and email open only when you follow them, and those services have their own policies.</p>

  <h2>Material Notes</h2>
  <p>Material Notes requests no Android permissions, including no internet access. Notes and attached photos are stored in the app's private storage; Android backup is disabled. Export and import are manual through the system file picker. Uninstalling the app removes its data.</p>

  <h2>Other apps</h2>
  <p>Material Reader is in development. If it is released, its data practices will be documented in this section before release.</p>

  <h2>Contact</h2>
  <p>Questions about this policy: <a href="mailto:potata@tuta.io">potata@tuta.io</a>, or the other channels on the <a href="/about/">About page</a>.</p>

  <h2>Changes</h2>
  <p>This policy is dated. Material changes will update the date above.</p>
</article>`;

  return {
    path: "/privacy/",
    file: "privacy/index.html",
    title: "Privacy — Material Apps",
    description: "Material Apps privacy policy: no accounts, no analytics, no cookies, no tracking, and the data practices of Material Notes.",
    body
  };
}
