// Crawlers of AI search and answer engines that the site welcomes by name.
// `User-agent: *` already allows them; naming them makes the choice explicit
// and gives one place to change it. To block one, move it to a rule with
// `disallow: '/'` in app/robots.ts.
export const AI_CRAWLERS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-User', 'Claude-SearchBot',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'Applebot-Extended', 'Bingbot',
];

/** Paths no crawler should fetch. */
export const DISALLOWED_PATHS = ['/admin', '/api/'];
