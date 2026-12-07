# material-apps.github.io

The static website for the Material Apps organization, published at
<https://material-apps.github.io/>.

It lists the apps, documents the privacy promise, and serves the latest release
facts for Material Notes. There is no framework, no package manager, and no npm
dependency: `build.mjs` uses Node built-ins only.

The generated site makes no third-party requests at runtime. Fonts, icons,
styles, and scripts are served from the same origin. Links to GitHub are plain
links, nothing more.

## Build locally

Requirements: Node 24 and Python 3 (Python is only needed for the preview
server).

```sh
node build.mjs
node scripts/check.mjs
python3 -m http.server -d dist 8000
```

Then open <http://localhost:8000/>.

`dist/` is generated and gitignored. `node scripts/check.mjs` verifies expected
pages, internal links, metadata, image alt text, self-hosted assets, and the
absence of placeholder output. It prints the total output size and the largest
files.

## Layout

```
content/site.json       Site name, base URL, optional contact email / support URL
content/apps.json       App catalog and pinned release fallback
content/pages/          Trusted HTML fragments for prose pages
src/layout.mjs          Document shell, header, footer, metadata
src/components.mjs      Buttons, chips, icons, app cards, principles
src/pages/              Page renderers
src/static/             CSS, JavaScript, icons, font
scripts/check.mjs       Build-time validation
```

The build writes `dist/index.html`, `dist/apps/index.html`,
`dist/apps/<slug>/index.html` for released apps, the prose pages, `404.html`,
`sitemap.xml`, `robots.txt`, `.nojekyll`, and `apps.json`.

## Add an app

1. Add an entry to `content/apps.json` with a unique `slug`, `name`, `status`,
   `tagline`, and the detail page data (`features`, `privacy`, `install`,
   `locales`).
2. For a released app, set `status` to `released`, fill `repo`, `package`,
   `license`, `minSdk`, the icon paths, and a `pinnedRelease` fallback. Add the
   icon files to `src/static/assets/icons/`.
3. For an app that is not released, use `status: "coming-soon"` and a `line`.
   It renders as a static card with an "In development" chip and gets no detail
   page and no link. Give it no `pinnedRelease`.

Released apps get a detail page at `/apps/<slug>/` automatically. The latest
release is fetched from the GitHub API at build time; see below.

## Add screenshots

Put image files in `src/static/assets/screenshots/` and add objects to the
app's `screenshots` array:

```json
"screenshots": [
  { "src": "/assets/screenshots/notes-list.png", "alt": "Notes list", "width": 360, "height": 780 }
]
```

The Screenshots section is hidden completely while the array is empty. Every
screenshot needs meaningful alt text. Do not use mockups or invented images.

## Contact email and support URL

Edit `content/site.json`:

```json
"email": "you@example.com",
"supportUrl": "https://example.com/support"
```

Both fields are optional. While they are empty, the mailto card and donation
link are omitted entirely; no placeholder is printed. The contact form is never
added, because a form would require a third-party service.

## Publish

1. Create the empty repository `material-apps/material-apps.github.io` in the
   organization.
2. Push this repository's `main` branch to it.
3. In the repository settings, open **Pages** and set **Source** to
   **GitHub Actions**.

`.github/workflows/deploy.yml` builds with `node build.mjs`, runs
`node scripts/check.mjs`, and deploys through the official Pages actions
(`configure-pages`, `upload-pages-artifact`, `deploy-pages`). There is no
`gh-pages` branch.

## Automatic release refresh

The deploy workflow runs on every push to `main`, every day at 05:17 UTC, and on
manual dispatch. On each run, `build.mjs` asks GitHub for the latest release of
each released app, downloads the APK, and computes its real byte length and
SHA-256. Those computed values are shown on the app page and in `apps.json`, so
the download button, size, and checksum always match.

If the API or download fails or times out, the build logs a warning and uses the
`pinnedRelease` object in `content/apps.json`. A brief GitHub outage never fails
a deployment. Update the pinned object when a release should be able to survive
an outage with its current data.

The download button points at the exact tagged release asset, never
`/releases/latest/`, so a newer release cannot make the file drift away from the
size and SHA-256 shown on the page.

Set `GITHUB_TOKEN` in the environment to raise API rate limits; the workflow
passes `${{ github.token }}` automatically. The site itself never fetches
anything at runtime.

## Font

`src/static/assets/fonts/roboto-flex-latin.woff2` is a subset of Roboto Flex.
It keeps the `opsz` and `wght` variation axes and pins the other axes to their
defaults to stay under the size budget. To rebuild it, subset the source TTF
with `pyftsubset` (Latin and punctuation, `--flavor=woff2`, features
`kern,liga,calt,ccmp,mark,mkmk`), then pin the unused axes with
`fontTools.varLib.instancer.instantiateVariableFont`. The license is in
`src/static/assets/fonts/OFL.txt`.

## License

GPL-3.0. See `LICENSE`.
