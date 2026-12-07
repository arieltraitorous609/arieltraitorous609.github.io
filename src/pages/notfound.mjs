import { button } from "../components.mjs";

export function notFoundPage(ctx) {
  const body = `<section class="notfound container">
  <div>
    <p class="notfound-code" aria-hidden="true">404</p>
    <h1>This page doesn't exist.</h1>
    <p>The link may be old, or the address may have a typo. The home page and the app catalog are a good place to start.</p>
    <div class="notfound-actions">
      ${button({ href: "/", label: "Home", iconName: "arrowRight", iconAfter: true })}
      ${button({ href: "/apps/", label: "Browse apps", variant: "tonal" })}
    </div>
  </div>
</section>`;

  return {
    path: "/404.html",
    file: "404.html",
    nav: "",
    title: "Page not found — Material Apps",
    description: "This page doesn't exist. Browse the Material Apps home page and app catalog instead.",
    body,
    sitemap: false,
    indexable: false
  };
}
