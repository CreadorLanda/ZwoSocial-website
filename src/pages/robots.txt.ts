import { abs } from '../lib/seo';

// Everyone may read and cite the site, search engines and AI assistants alike.
// The AI crawlers are named so the intent is plain to them and to whoever
// reads this file; a group of their own would otherwise fall back to "*".
const AI = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'CCBot',
];

export const GET = () =>
  new Response(
    [
      'User-agent: *',
      'Allow: /',
      '',
      ...AI.map((ua) => `User-agent: ${ua}`),
      'Allow: /',
      '',
      `Sitemap: ${abs('/sitemap.xml')}`,
      '',
      `# A summary of the site for language models: ${abs('/llms.txt')}`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
