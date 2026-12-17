import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/content';
import { ARTICLES } from './seo';

export type Article = CollectionEntry<'articles'>;

export const articlePath = (a: Article) => `${ARTICLES[a.data.lang as Lang]}${a.data.slug}/`;

/** Published articles in one language, newest first. */
export async function articlesIn(lang: Lang): Promise<Article[]> {
  const all = await getCollection('articles', (a: Article) => a.data.lang === lang && !a.data.draft);
  return all.sort((a: Article, b: Article) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The same article in the other language, if it has been translated. */
export async function translationOf(a: Article): Promise<Article | undefined> {
  const all = await getCollection('articles', (b: Article) => b.data.key === a.data.key && b.data.lang !== a.data.lang && !b.data.draft);
  return all[0];
}

export function readingMinutes(body: string | undefined) {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(d: Date, lang: Lang) {
  return d.toLocaleDateString(lang === 'pt' ? 'pt-PT' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
