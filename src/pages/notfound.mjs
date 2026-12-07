export function notFoundPage() {
  const body = `<section class="not-found">
  <h1>Page not found</h1>
  <p>That page doesn't exist.</p>
  <p><a href="/">Go home</a></p>
</section>`;

  return {
    path: "/404.html",
    file: "404.html",
    title: "Page not found — Material Apps",
    description: "That page doesn't exist.",
    body,
    sitemap: false,
    indexable: false
  };
}
