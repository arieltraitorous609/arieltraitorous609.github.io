import { readFileSync } from "node:fs";
import { esc, principlesGrid } from "../components.mjs";

function fragment(name) {
  return readFileSync(new URL(`../../content/pages/${name}.html`, import.meta.url), "utf8").trim();
}

function pageHero(eyebrow, title, lede) {
  return `<section class="page-hero container">
  <p class="eyebrow">${esc(eyebrow)}</p>
  <h1>${esc(title)}</h1>
  <p class="lede">${esc(lede)}</p>
</section>`;
}

function prosePage(page, content) {
  return `${pageHero(page.eyebrow, page.title, page.lede)}
<article class="container prose">
${content}
</article>`;
}

export function privacyPage(ctx) {
  return {
    path: "/privacy/",
    file: "privacy/index.html",
    nav: "privacy",
    title: "Privacy — Material Apps",
    description:
      "How Material Apps handles privacy: no analytics, no cookies, no accounts, and no third-party scripts. The apps are offline by default.",
    body: prosePage(
      {
        eyebrow: "Privacy",
        title: "Privacy, by design.",
        lede: "No analytics, no cookies, no accounts. Here is exactly what the site and the apps do, and what they do not do."
      },
      fragment("privacy")
    )
  };
}

export function contactPage(ctx) {
  const email = String(ctx.site.email || "").trim();
  const emailCard = email
    ? `<aside class="callout">
  <p class="callout-label">Email</p>
  <p><a href="mailto:${esc(email)}">${esc(email)}</a></p>
</aside>`
    : "";

  return {
    path: "/contact/",
    file: "contact/index.html",
    nav: "contact",
    title: "Contact — Material Apps",
    description:
      "How to reach Material Apps: GitHub Issues, why there is no contact form, and where to report bugs or translation problems.",
    body: prosePage(
      {
        eyebrow: "Contact",
        title: "Contact",
        lede: "The project is small, so the channels are few."
      },
      `${fragment("contact")}${emailCard ? `\n${emailCard}` : ""}`
    )
  };
}

export function supportPage(ctx) {
  const supportUrl = String(ctx.site.supportUrl || "").trim();
  const extra = supportUrl
    ? `<p class="donation-note">You can also support the project directly: <a href="${esc(supportUrl)}" rel="noopener">support the apps</a>.</p>`
    : `<p class="donation-note">There's no donation link yet. Stars, bug reports, and translation fixes help more right now.</p>`;

  return {
    path: "/support/",
    file: "support/index.html",
    nav: "support",
    title: "Support — Material Apps",
    description:
      "Support Material Apps by starring the repository, reporting bugs, helping translate, or sharing the app catalog.",
    body: prosePage(
      {
        eyebrow: "Support",
        title: "Support the apps",
        lede: "The most useful support is free."
      },
      `${fragment("support")}\n${extra}`
    )
  };
}

export function aboutPage(ctx) {
  const content = fragment("about").replace("<!-- PRINCIPLES -->", principlesGrid());

  return {
    path: "/about/",
    file: "about/index.html",
    nav: "about",
    title: "About — Material Apps",
    description:
      "Material Apps is an independent project building small, private Android apps with Kotlin, Compose, and Material 3 Expressive.",
    body: prosePage(
      {
        eyebrow: "About",
        title: "Small apps, made carefully.",
        lede: "Independent, offline-first Android tools built with Kotlin and Compose."
      },
      content
    )
  };
}
