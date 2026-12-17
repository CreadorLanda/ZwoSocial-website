// RSS and the sitemap are written by hand: two small XML files are easier to
// keep exact (hreflang pairs, lastmod) than an integration's options.
import type { Lang } from '../i18n/content';
import { content } from '../i18n/content';
import { abs, ARTICLES, HOME, NAME } from './seo';
import { articlesIn, articlePath, translationOf } from './articles';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export async function rss(lang: Lang) {
  const t = content[lang].articles;
  const items = (await articlesIn(lang))
    .map(
      (a) => `    <item>
      <title>${esc(a.data.title)}</title>
      <link>${abs(articlePath(a))}</link>
      <guid isPermaLink="true">${abs(articlePath(a))}</guid>
      <description>${esc(a.data.description)}</description>
      <pubDate>${a.data.date.toUTCString()}</pubDate>
${a.data.tags.map((tag) => `      <category>${esc(tag)}</category>`).join('\n')}
    </item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(`${NAME} — ${t.kicker}`)}</title>
    <link>${abs(ARTICLES[lang])}</link>
    <atom:link href="${abs(lang === 'pt' ? '/pt/rss.xml' : '/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${esc(t.metaDescription)}</description>
    <language>${lang === 'pt' ? 'pt-PT' : 'en'}</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}

type Url = { loc: string; alt: Partial<Record<Lang, string>>; lastmod?: Date };

export async function sitemap() {
  const urls: Url[] = [
    { loc: HOME.en, alt: HOME },
    { loc: HOME.pt, alt: HOME },
    { loc: ARTICLES.en, alt: ARTICLES },
    { loc: ARTICLES.pt, alt: ARTICLES },
  ];
  for (const lang of ['en', 'pt'] as Lang[]) {
    const list = await articlesIn(lang);
    if (list[0]) urls.find((u) => u.loc === ARTICLES[lang])!.lastmod = list[0].data.updated ?? list[0].data.date;
    for (const a of list) {
      const tr = await translationOf(a);
      const alt: Partial<Record<Lang, string>> = { [lang]: articlePath(a) };
      if (tr) alt[tr.data.lang as Lang] = articlePath(tr);
      urls.push({ loc: articlePath(a), alt, lastmod: a.data.updated ?? a.data.date });
    }
  }
  const body = urls
    .map((u) => {
      const links = (Object.entries(u.alt) as [Lang, string][])
        .map(([l, p]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(p)}" />`)
        .concat(u.alt.en ? [`    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(u.alt.en)}" />`] : [])
        .join('\n');
      return `  <url>
    <loc>${abs(u.loc)}</loc>
${u.lastmod ? `    <lastmod>${u.lastmod.toISOString().slice(0, 10)}</lastmod>\n` : ''}${links}
  </url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${body}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
