// Plain-text views of the site for AI assistants and answer engines:
// /llms.txt (an index, after llmstxt.org), /llms-full.txt (every article in
// full) and a Markdown copy of each article next to its page
// (/articles/<slug>.md). All of it is built from the same content as the
// HTML, so the two never say different things.
import type { Lang } from '../i18n/content';
import { content, REPO, STORE } from '../i18n/content';
import { abs, ARTICLES, HOME, NAME } from './seo';
import { articlePath, articlesIn, type Article } from './articles';

const LABELS: Record<Lang, { published: string; updated: string; language: string; faq: string; source: string }> = {
  en: { published: 'Published', updated: 'Updated', language: 'Language', faq: 'Frequently asked questions', source: 'Source' },
  pt: { published: 'Publicado', updated: 'Atualizado', language: 'Idioma', faq: 'Perguntas frequentes', source: 'Fonte' },
};

const day = (d: Date) => d.toISOString().slice(0, 10);

/** Where the Markdown copy of an article lives: the page path without its trailing slash, plus .md. */
export const markdownPath = (a: Article) => `${articlePath(a).replace(/\/$/, '')}.md`;

/** Root-relative links and images, made absolute so the text stands on its own. */
const absolutize = (md: string) =>
  md.replace(/(\]\(|src=")\/(?!\/)/g, (_m, lead: string) => `${lead}${abs('/')}`);

/** The number of words a reader gets, FAQ included. */
export function wordCount(a: Article): number {
  const faq = a.data.faq.map((f) => `${f.q} ${f.a}`).join(' ');
  return `${a.body ?? ''} ${faq}`.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}

export function articleMarkdown(a: Article): string {
  const lang = a.data.lang as Lang;
  const l = LABELS[lang];
  const meta = [
    `- ${l.source}: ${abs(articlePath(a))}`,
    `- ${l.published}: ${day(a.data.date)}`,
    ...(a.data.updated ? [`- ${l.updated}: ${day(a.data.updated)}`] : []),
    `- ${l.language}: ${lang === 'pt' ? 'pt-PT' : 'en'}`,
    `- ${NAME}: ${abs(HOME[lang])}`,
  ].join('\n');
  const faq = a.data.faq.length
    ? `\n\n## ${l.faq}\n\n${a.data.faq.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')}`
    : '';
  return `# ${a.data.title}\n\n> ${a.data.description}\n\n${meta}\n\n${absolutize((a.body ?? '').trim())}${faq}\n`;
}

const text = (body: string) => new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export const markdownResponse = (a: Article) => text(articleMarkdown(a));

export async function llmsIndex(): Promise<Response> {
  const en = content.en;
  const [enList, ptList] = await Promise.all([articlesIn('en'), articlesIn('pt')]);
  const list = (items: Article[]) =>
    items.map((a) => `- [${a.data.title}](${abs(articlePath(a))}): ${a.data.description} Markdown: ${abs(markdownPath(a))}`).join('\n');
  const faq = en.faq.items.map((f) => `- **${f.q}** ${f.a}`).join('\n');
  const body = `# ${NAME}

> ${en.meta.description}

${NAME} is its own messenger with its own accounts, for Android and iPhone. The site is in English (${abs(HOME.en)}) and European Portuguese (${abs(HOME.pt)}). Every article below also has a plain Markdown copy, listed next to it.

## Download and source

- [Google Play](${STORE.play}): ${NAME} for Android
- [App Store](${STORE.ios}): ${NAME} for iPhone
- [Source code on GitHub](${REPO}): open source under AGPL-3.0

## Frequently asked questions

${faq}

## Articles

${list(enList)}

## Artigos em português

${list(ptList)}

## Optional

- [Every article in full](${abs('/llms-full.txt')}): all articles above as one Markdown file
- [Articles index](${abs(ARTICLES.en)}) and [índice de artigos](${abs(ARTICLES.pt)})
- [Sitemap](${abs('/sitemap.xml')})
`;
  return text(body);
}

export async function llmsFull(): Promise<Response> {
  const all = [...(await articlesIn('en')), ...(await articlesIn('pt'))];
  return text(`# ${NAME}: all articles\n\n> ${content.en.meta.description}\n\n${all.map(articleMarkdown).join('\n---\n\n')}`);
}
