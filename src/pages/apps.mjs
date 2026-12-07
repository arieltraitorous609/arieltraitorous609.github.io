import { appCard, readerBand } from "../components.mjs";

export function appsPage(ctx) {
  const { apps, releases } = ctx;
  const notes = apps.find((app) => app.slug === "notes");
  const reader = apps.find((app) => app.slug === "reader");

  const body = `<section class="page-hero container">
  <p class="eyebrow">Catalog</p>
  <h1>Apps</h1>
  <p class="lede">Small tools that stay offline. One is available now; the next is still in development.</p>
</section>

<section class="container section-tight" aria-label="All apps">
${appCard(notes, releases.notes)}
${readerBand(reader)}
</section>`;

  return {
    path: "/apps/",
    file: "apps/index.html",
    nav: "apps",
    title: "Apps — Material Apps",
    description:
      "Every Material Apps app: offline by default, GPL-3.0, zero permissions. Material Notes is available now; Material Reader is in development.",
    body
  };
}
