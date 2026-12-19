import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const sitemapPath = join(__dirname, "..", "public", "sitemap-0.xml");

const SITE_URL = "https://www.medinovastudio.com";
const LOCALES = ["en", "fr", "ar"];
const XHTML_NS = "http://www.w3.org/1999/xhtml";

/**
 * Lightweight structural validation for the generated sitemap.
 *
 * The previous version of this script appended `xmlns:xhtml` even when
 * next-sitemap had already declared it, producing a duplicate attribute that
 * made the entire sitemap invalid XML. This check fails the build instead of
 * silently publishing a broken file.
 */
function validateSitemap(xml) {
  const errors = [];

  const openTagPattern = /<([A-Za-z][\w:.-]*)(\s[^<>]*?)?\/?>/g;
  for (const match of xml.matchAll(openTagPattern)) {
    const tag = match[1];
    const attrs = match[2] ?? "";
    const names = [...attrs.matchAll(/([A-Za-z_:][\w:.-]*)\s*=/g)].map(
      (m) => m[1]
    );
    const duplicates = names.filter((name, index) => names.indexOf(name) !== index);
    if (duplicates.length) {
      errors.push(`<${tag}> has duplicate attribute(s): ${[...new Set(duplicates)].join(", ")}`);
    }
  }

  const rootTag = xml.match(/<urlset\b[^>]*>/)?.[0] ?? "";
  if (!rootTag.includes('xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"')) {
    errors.push("<urlset> is missing the sitemap namespace");
  }
  if (!rootTag.includes(`xmlns:xhtml="${XHTML_NS}"`)) {
    errors.push("<urlset> is missing the xhtml namespace");
  }

  if (!xml.includes("</urlset>")) errors.push("missing closing </urlset>");
  const locCount = (xml.match(/<loc>/g) ?? []).length;
  const urlCount = (xml.match(/<\/url>/g) ?? []).length;
  if (locCount !== urlCount) {
    errors.push(`mismatched <loc> (${locCount}) and </url> (${urlCount}) counts`);
  }
  if (urlCount === 0) errors.push("sitemap contains no URLs");

  if (errors.length) {
    throw new Error(`Invalid sitemap XML:\n - ${errors.join("\n - ")}`);
  }
}

let xml = readFileSync(sitemapPath, "utf8");

// next-sitemap already emits the xhtml namespace. Only add it when absent.
if (!/<urlset\b[^>]*\bxmlns:xhtml\s*=/.test(xml)) {
  xml = xml.replace(
    /<urlset\b/,
    `<urlset xmlns:xhtml="${XHTML_NS}"`
  );
}

xml = xml.replace(/<url>[\s\S]*?<\/url>/g, (urlBlock) => {
  // Remove previously injected hreflang links so the script is idempotent.
  const cleanBlock = urlBlock.replace(/\s*<xhtml:link\b[^>]*\/>/g, "");
  const locMatch = cleanBlock.match(/<loc>([^<]+)<\/loc>/);
  if (!locMatch) return cleanBlock;

  const url = new URL(locMatch[1], SITE_URL);
  const segments = url.pathname.split("/").filter(Boolean);
  if (!segments.length || !LOCALES.includes(segments[0])) return cleanBlock;

  const rest = segments.slice(1).join("/");
  const altUrl = (l) => `${SITE_URL}/${l}${rest ? `/${rest}` : ""}`;

  const links = LOCALES.map(
    (l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${altUrl(l)}"/>`
  );
  links.push(
    `<xhtml:link rel="alternate" hreflang="x-default" href="${altUrl("en")}"/>`
  );

  return cleanBlock.replace(/<\/url>\s*$/, `${links.join("")}</url>`);
});

validateSitemap(xml);

writeFileSync(sitemapPath, xml, "utf8");
console.log("✅ sitemap hreflang links injected and XML validated");
