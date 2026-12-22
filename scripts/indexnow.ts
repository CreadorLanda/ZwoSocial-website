// Tells Bing, Yandex, Seznam and Naver (through IndexNow) that the live site
// changed, so a new article is crawled within hours instead of weeks.
// Run after a deploy reaches production:  bun run indexnow
// The key is public by design: it only proves the request comes from the site
// that serves public/<key>.txt.
import { readdirSync } from 'node:fs';

const SITE = 'https://www.zwosocial.com';
const key = readdirSync(new URL('../public/', import.meta.url))
  .map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1])
  .find(Boolean);
if (!key) throw new Error('No IndexNow key file (public/<32 hex>.txt) found');

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error('The live sitemap lists no URLs');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation: `${SITE}/${key}.txt`, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} URLs`);
if (res.status >= 300) process.exit(1);
