// Everything search engines and link previews read: absolute URLs, locales,
// and the schema.org graph. Kept in one place so every page says the same thing.
import { REPO, STORE } from '../i18n/content';
import type { Lang } from '../i18n/content';

// The host the site is served from. zwosocial.com answers with a 308 to www,
// so canonicals, hreflang and the sitemap must name www or they point at a redirect.
export const SITE = 'https://www.zwosocial.com';
export const NAME = 'ZwoSocial';

export const LOCALE: Record<Lang, string> = { en: 'en_US', pt: 'pt_PT' };
export const HOME: Record<Lang, string> = { en: '/', pt: '/pt/' };
export const ARTICLES: Record<Lang, string> = { en: '/articles/', pt: '/pt/artigos/' };

export const abs = (path: string) => new URL(path, SITE).href;
export const ogImage = (lang: Lang) => abs(`/og/og-${lang}.jpg`);

const ORG_ID = `${SITE}/#organization`;
const SITE_ID = `${SITE}/#website`;
const APP_ID = `${SITE}/#app`;

export function organization() {
  return {
    '@type': 'Organization',
    '@id': ORG_ID,
    name: NAME,
    url: SITE,
    logo: { '@type': 'ImageObject', url: abs('/logo.png'), width: 512, height: 512 },
    sameAs: [REPO, STORE.play, STORE.ios],
  };
}

export function website(lang: Lang, description: string) {
  return {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: SITE,
    name: NAME,
    description,
    inLanguage: ['en', 'pt-PT'],
    publisher: { '@id': ORG_ID },
  };
}

export function app(lang: Lang, description: string) {
  return {
    '@type': 'MobileApplication',
    '@id': APP_ID,
    name: NAME,
    description,
    url: abs(HOME[lang]),
    image: abs('/logo.png'),
    applicationCategory: 'CommunicationApplication',
    operatingSystem: 'Android, iOS',
    inLanguage: lang === 'pt' ? 'pt-PT' : 'en',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    downloadUrl: [STORE.play, STORE.ios],
    license: 'https://www.gnu.org/licenses/agpl-3.0.html',
    isAccessibleForFree: true,
    publisher: { '@id': ORG_ID },
  };
}

export function faqPage(items: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function article(a: {
  lang: Lang;
  title: string;
  description: string;
  path: string;
  date: Date;
  updated?: Date;
  tags: string[];
  words?: number;
}) {
  return {
    '@type': 'BlogPosting',
    '@id': `${abs(a.path)}#article`,
    headline: a.title,
    description: a.description,
    url: abs(a.path),
    mainEntityOfPage: abs(a.path),
    inLanguage: a.lang === 'pt' ? 'pt-PT' : 'en',
    datePublished: a.date.toISOString(),
    dateModified: (a.updated ?? a.date).toISOString(),
    image: ogImage(a.lang),
    keywords: a.tags.join(', '),
    ...(a.tags[0] ? { articleSection: a.tags[0] } : {}),
    ...(a.words ? { wordCount: a.words } : {}),
    isAccessibleForFree: true,
    isPartOf: { '@id': SITE_ID },
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    about: { '@id': APP_ID },
  };
}

export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': nodes });
