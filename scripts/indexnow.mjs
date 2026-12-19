import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

/**
 * Submits every URL in the generated sitemap to IndexNow (Bing, Yandex and
 * other participating engines). Run this after deploying a production build:
 *
 *   npm run indexnow
 */

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

const SITE_URL = "https://www.medinovastudio.com";
const KEY_FILE = "80e45c87a7ff26489374245aa4cf3c6e.txt";
const KEY = readFileSync(join(root, "public", KEY_FILE), "utf8").trim();

const sitemap = readFileSync(join(root, "public", "sitemap-0.xml"), "utf8");
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

if (urlList.length === 0) {
  console.error("No URLs found in public/sitemap-0.xml");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: `${SITE_URL}/${KEY_FILE}`,
    urlList,
  }),
});

const body = await response.text();
console.log(`IndexNow: ${response.status} ${response.statusText}`);
if (body) console.log(body);
if (!response.ok) process.exit(1);
console.log(`Submitted ${urlList.length} URLs.`);
