export function aboutPage(ctx) {
  const body = `<section class="page-head">
  <h1>About</h1>
</section>

<div class="prose">
  <p>Material Apps is an independent project building small Android apps that work offline. The apps are written in Kotlin with Jetpack Compose, and are designed to need as little as possible: no accounts, no analytics, no network.</p>
  <p>Material Notes is the first release. Material Reader is in development.</p>

  <h2>Contact</h2>
  <dl class="link-list">
    <div><dt>Email</dt><dd><a href="mailto:potata@tuta.io">potata@tuta.io</a></dd></div>
    <div><dt>X</dt><dd><a href="https://x.com/potatameister" rel="noopener">@potatameister</a></dd></div>
    <div><dt>Discord</dt><dd><a href="https://discord.gg/dSPXHWtHAX" rel="noopener">discord.gg/dSPXHWtHAX</a></dd></div>
  </dl>

  <h2>Support</h2>
  <p>If you want to support the project financially:</p>
  <dl class="link-list">
    <div><dt>Buy Me a Coffee</dt><dd><a href="https://buymeacoffee.com/potatameister" rel="noopener">buymeacoffee.com/potatameister</a></dd></div>
    <div><dt>GitHub Sponsors</dt><dd><a href="https://github.com/sponsors/potatameister" rel="noopener">github.com/sponsors/potatameister</a></dd></div>
  </dl>

  <h2>Source</h2>
  <p>This site is open source: <a href="https://github.com/material-apps/material-apps.github.io" rel="noopener">github.com/material-apps/material-apps.github.io</a>.</p>
  <p>The apps live under <a href="https://github.com/material-apps" rel="noopener">github.com/material-apps</a>.</p>
  <p><a href="/privacy/">Privacy policy</a></p>
</div>`;

  return {
    path: "/about/",
    file: "about/index.html",
    title: "About — Material Apps",
    description: "About Material Apps, the project, contact channels, support, and the source for the site and apps.",
    body
  };
}
