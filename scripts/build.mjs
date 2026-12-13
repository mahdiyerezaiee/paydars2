import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"
import { build, loadEnv } from "vite"

const root = fileURLToPath(new URL("../", import.meta.url))
const output = join(root, "dist")
const cache = join(root, ".vite")
const env = loadEnv("production", root, ["SITE_URL", "GOOGLE_SITE_VERIFICATION", "VERCEL_", "VITE_VERCEL_"])
const origin = siteOrigin(env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || env.VITE_VERCEL_PROJECT_PRODUCTION_URL)
const preview = env.VERCEL_ENV === "preview" || env.VITE_VERCEL_ENV === "preview"

function siteOrigin(value) {
  if (!value) return ""
  const url = new URL(value.includes("://") ? value : "https://" + value)
  if (!["http:", "https:"].includes(url.protocol) || url.pathname !== "/" || url.username || url.password || url.search || url.hash) {
    throw new Error("SITE_URL must be an HTTP(S) origin without a path, query, or credentials.")
  }
  return url.origin
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character])
}

function makeHead({ metadata, data }, pathname) {
  const { title, description, image, noindex } = metadata
  const url = origin + pathname
  const tags = [`<title>${escapeHtml(title)}</title>`]
  function meta(attribute, name, value) {
    tags.push(`<meta ${attribute}="${name}" content="${escapeHtml(value)}" />`)
  }
  if (description) meta("name", "description", description)
  if (noindex || preview) meta("name", "robots", "noindex, follow")
  if (pathname === "/" && !preview && env.GOOGLE_SITE_VERIFICATION) {
    meta("name", "google-site-verification", env.GOOGLE_SITE_VERIFICATION)
  }
  if (description) {
    meta("property", "og:type", "website")
    meta("property", "og:locale", "fa_IR")
    meta("property", "og:site_name", "پای‌درس")
    meta("property", "og:title", title)
    meta("property", "og:description", description)
    if (origin && !noindex) {
      tags.push(`<link rel="canonical" href="${escapeHtml(url)}" />`)
      meta("property", "og:url", url)
    }
    if (origin && image) {
      meta("property", "og:image", new URL(image, origin).href)
      meta("name", "twitter:card", "summary_large_image")
    }
  }
  if (data) {
    const json = JSON.stringify(data).replace(/</g, "\\u003c")
    tags.push(`<script type="application/ld+json">${json}</script>`)
  }
  return tags.join("\n    ")
}

await build({ root, configLoader: "native" })
const template = await readFile(join(output, "index.html"), "utf8")
const headMarker = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/
const rootMarker = '<div id="root"></div>'
if (!headMarker.test(template) || !template.includes(rootMarker)) throw new Error("Missing HTML template markers.")

await mkdir(cache, { recursive: true })
const staging = await mkdtemp(join(cache, "prerender-"))
try {
  await build({
    root,
    configFile: false,
    build: {
      ssr: "src/prerender.jsx",
      outDir: staging,
      rollupOptions: { output: { entryFileNames: "render.mjs" } },
    },
  })
  const { pagePaths, renderPage } = await import(pathToFileURL(join(staging, "render.mjs")))
  const indexable = []
  for (const pathname of pagePaths) {
    const page = renderPage(pathname, origin)
    const filename = join(output, pathname === "/" ? "index.html" : pathname.slice(1) + ".html")
    await mkdir(dirname(filename), { recursive: true })
    const html = template
      .replace(headMarker, () => makeHead(page, pathname))
      .replace(rootMarker, () => `<div id="root">${page.markup}</div>`)
    await writeFile(filename, html)
    if (!page.metadata.noindex) indexable.push(pathname)
  }

  const publishSitemap = origin && !preview
  if (publishSitemap) {
    const urls = indexable.map((pathname) => `  <url><loc>${escapeHtml(origin + pathname)}</loc></url>`)
    await writeFile(join(output, "sitemap.xml"), [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      "</urlset>",
      "",
    ].join("\n"))
  }
  await writeFile(join(output, "robots.txt"), "User-agent: *\nAllow: /\n" + (publishSitemap ? "Sitemap: " + origin + "/sitemap.xml\n" : ""))
  console.log(`Rendered ${pagePaths.length} HTML pages.`)
  if (!origin) console.log("Set SITE_URL to generate a sitemap and absolute canonical URLs outside Vercel.")
} finally {
  if (dirname(resolve(staging)) === resolve(cache)) await rm(staging, { recursive: true, force: true })
}
