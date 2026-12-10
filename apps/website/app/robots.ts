import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const commonDisallows = ['/api/', '/admin-internal/'];

  const aiBots = [
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'Claude-SearchBot',
    'Claude-User',
    'Perplexity-User',
    'Applebot',
    'ClaudeBot',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Applebot-Extended',
    'cohere-ai',
    'Bytespider',
    'CCBot',
    'Diffbot',
    'FacebookBot',
    'Omgilibot',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: commonDisallows,
      },
      ...aiBots.map((bot) => ({
        userAgent: bot,
        allow: '/',
        disallow: commonDisallows,
      })),
    ],
    sitemap: 'https://dineiz.com/sitemap.xml',
  }
}
