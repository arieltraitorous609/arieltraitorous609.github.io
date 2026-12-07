import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.join(root, "..", "dist");
const baseUrl = "https://material-apps.github.io";

const errors = [];
const passes = [];

function pass(message) {
  passes.push(message);
}

function fail(message) {
  errors.push(message);
}

function formatBytes(bytes) {
  if (bytes >= 1_000_000) return `${(bytes / 1_000_000).toFixed(2)} MB`;
  if (bytes >= 1_000) return `${(bytes / 1_000).toFixed(1)} KB`;
  return `${bytes} B`;
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

let allFiles;
try {
  allFiles = await walk(distDir);
} catch (error) {
  console.error(`dist/ is missing or unreadable: ${error.message}`);
  process.exit(1);
}

const relativeFiles = new Set(
  allFiles.map((file) => path.relative(distDir, file).split(path.sep).join("/"))
);

const expected = [
  "index.html",
  "apps/index.html",
  "apps/notes/index.html",
  "privacy/index.html",
  "about/index.html",
  "contact/index.html",
  "support/index.html",
  "404.html",
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
  "apps.json"
];

for (const file of expected) {
  if (!relativeFiles.has(file)) fail(`Missing expected file: ${file}`);
}
if (errors.length === 0) pass(`${expected.length} expected files present`);
else pass("Expected file check ran");

const htmlFiles = allFiles.filter((file) => file.endsWith(".html"));
if (htmlFiles.length !== 8) fail(`Expected 8 HTML pages, found ${htmlFiles.length}`);
else pass("8 HTML pages found");

const titles = new Map();
const descriptions = new Map();

function urlToFile(rawUrl, fromFile) {
  const clean = rawUrl.split("#")[0].split("?")[0];
  if (!clean) return null;
  let target;
  if (clean.startsWith("/")) {
    target = path.join(distDir, clean.slice(1));
  } else if (/^[a-z][a-z0-9+.-]*:/i.test(clean) || clean.startsWith("//")) {
    return null;
  } else {
    target = path.join(path.dirname(path.join(distDir, fromFile)), clean);
  }
  if (clean.endsWith("/")) target = path.join(target, "index.html");
  return path.normalize(target);
}

const textExtensions = new Set([".html", ".css", ".js", ".json", ".xml", ".txt", ".svg"]);
const forbidden = [
  { label: "undefined", pattern: /\bundefined\b/ },
  { label: "[object Object]", pattern: /\[object Object\]/ },
  { label: "TODO", pattern: /\bTODO\b/ },
  { label: "lorem", pattern: /lorem/i }
];

for (const file of allFiles) {
  const relative = path.relative(distDir, file).split(path.sep).join("/");
  if (!textExtensions.has(path.extname(file))) continue;
  const text = await readFile(file, "utf8");
  for (const marker of forbidden) {
    if (marker.pattern.test(text)) {
      fail(`${relative} contains forbidden text: ${marker.label}`);
    }
  }
}

for (const file of htmlFiles) {
  const relative = path.relative(distDir, file).split(path.sep).join("/");
  const html = await readFile(file, "utf8");

  const title = html.match(/<title>([\s\S]*?)<\/title>/i);
  if (!title || !title[1].trim()) {
    fail(`${relative} has no <title>`);
  } else {
    const value = title[1].trim();
    if (titles.has(value)) fail(`${relative} duplicates the title of ${titles.get(value)}`);
    titles.set(value, relative);
  }

  const description = html.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  if (!description || !description[1].trim()) {
    fail(`${relative} has no meta description`);
  } else {
    const value = description[1];
    if (descriptions.has(value)) fail(`${relative} duplicates the description of ${descriptions.get(value)}`);
    descriptions.set(value, relative);
  }

  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  if (!canonical) {
    fail(`${relative} has no canonical URL`);
  } else if (!canonical[1].startsWith(baseUrl)) {
    fail(`${relative} canonical is not absolute: ${canonical[1]}`);
  }

  const imageTags = html.match(/<img\b[^>]*>/gi) || [];
  for (const tag of imageTags) {
    if (!/\salt\s*=/i.test(tag)) fail(`${relative} has an <img> without alt: ${tag.slice(0, 80)}`);
  }

  const links = html.match(/\s(?:href|src)="[^"]*"/gi) || [];
  for (const attribute of links) {
    const value = attribute.replace(/^\s*(?:href|src)="/i, "").replace(/"$/, "");
    if (!value || value.startsWith("#")) continue;
    if (/^(?:mailto:|tel:|data:)/i.test(value)) continue;
    if (/^(?:https?:)?\/\//i.test(value)) continue;
    const target = urlToFile(value, relative);
    if (!target) continue;
    const targetRelative = path.relative(distDir, target).split(path.sep).join("/");
    if (targetRelative.startsWith("..") || path.isAbsolute(targetRelative)) {
      fail(`${relative} links outside dist: ${value}`);
      continue;
    }
    if (!relativeFiles.has(targetRelative)) {
      fail(`${relative} links to a missing internal file: ${value}`);
    }
  }

  if (/\ssrc="(?:https?:)?\/\//i.test(html)) {
    fail(`${relative} loads an external src`);
  }
  if (/\ssrcset="[^"]*(?:https?:)?\/\//i.test(html)) {
    fail(`${relative} loads an external srcset`);
  }

  const linkTags = html.match(/<link\b[^>]*>/gi) || [];
  for (const tag of linkTags) {
    const rel = tag.match(/\srel="([^"]*)"/i);
    const href = tag.match(/\shref="([^"]*)"/i);
    if (!rel || !href) continue;
    const relValue = rel[1].toLowerCase();
    const subresource = /(?:stylesheet|preload|prefetch|icon|apple-touch-icon|manifest)/.test(relValue);
    if (subresource && /^(?:https?:)?\/\//i.test(href[1])) {
      fail(`${relative} loads an external ${relValue}: ${href[1]}`);
    }
  }

  const jsonLdBlocks = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi) || [];
  for (const block of jsonLdBlocks) {
    const payload = block.replace(/^<script[^>]*>/i, "").replace(/<\/script>$/i, "");
    try {
      JSON.parse(payload);
    } catch (error) {
      fail(`${relative} has invalid JSON-LD: ${error.message}`);
    }
  }
}

if (titles.size === htmlFiles.length) pass("Every page has a unique title");
if (descriptions.size === htmlFiles.length) pass("Every page has a unique meta description");

const cssFiles = allFiles.filter((file) => file.endsWith(".css"));
for (const file of cssFiles) {
  const relative = path.relative(distDir, file).split(path.sep).join("/");
  const css = await readFile(file, "utf8");
  if (/url\(\s*["']?(?:https?:)?\/\//i.test(css)) fail(`${relative} loads an external resource`);
  if (/@import\s+(?:url\()?["']?(?:https?:)?\/\//i.test(css)) fail(`${relative} imports an external stylesheet`);
}
if (cssFiles.length > 0) pass("No external CSS resources");

const appsJsonPath = path.join(distDir, "apps.json");
try {
  const catalog = JSON.parse(await readFile(appsJsonPath, "utf8"));
  if (!Array.isArray(catalog.apps) || catalog.apps.length === 0) {
    fail("apps.json has no apps");
  } else {
    pass(`apps.json parses (${catalog.apps.length} apps)`);
  }
} catch (error) {
  fail(`apps.json is invalid: ${error.message}`);
}

try {
  const sitemap = await readFile(path.join(distDir, "sitemap.xml"), "utf8");
  if (!sitemap.includes(`${baseUrl}/apps/notes/`)) fail("sitemap.xml is missing the notes page");
  if (!sitemap.includes(`${baseUrl}/privacy/`)) fail("sitemap.xml is missing the privacy page");
  pass("sitemap.xml contains absolute page URLs");
} catch (error) {
  fail(`sitemap.xml is unreadable: ${error.message}`);
}

const filesWithSizes = [];
let totalSize = 0;
for (const file of allFiles) {
  const info = await stat(file);
  totalSize += info.size;
  filesWithSizes.push({
    relative: path.relative(distDir, file).split(path.sep).join("/"),
    size: info.size
  });
}
filesWithSizes.sort((a, b) => b.size - a.size);

for (const message of passes) console.log(`ok  ${message}`);
if (errors.length > 0) {
  console.error("");
  for (const message of errors) console.error(`err ${message}`);
  console.error(`\n${errors.length} problem(s) found.`);
  process.exitCode = 1;
} else {
  console.log(`\nAll checks passed.`);
}

console.log(`\nTotal transfer size (uncompressed): ${formatBytes(totalSize)} across ${filesWithSizes.length} files`);
console.log("Largest files:");
for (const item of filesWithSizes.slice(0, 10)) {
  console.log(`  ${formatBytes(item.size).padStart(9)}  ${item.relative}`);
}
