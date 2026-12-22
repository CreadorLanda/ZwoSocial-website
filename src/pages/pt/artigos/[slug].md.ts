import type { APIRoute } from 'astro';
import { articlesIn, type Article } from '../../../lib/articles';
import { markdownResponse } from '../../../lib/llms';

// A plain Markdown copy of each article, next to its page, for AI assistants.
export async function getStaticPaths() {
  return (await articlesIn('pt')).map((entry) => ({ params: { slug: entry.data.slug }, props: { entry } }));
}
export const GET: APIRoute = ({ props }) => markdownResponse((props as { entry: Article }).entry);
