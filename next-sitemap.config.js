/** @type {import('next-sitemap').IConfig} */

// AI and answer-engine crawlers we explicitly welcome. Keeping search/answer
// crawlers and training crawlers listed separately makes the policy easy to
// audit and change without touching the wildcard rule.
const AI_SEARCH_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Claude-SearchBot",
];
const AI_TRAINING_BOTS = ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended"];

module.exports = {
  siteUrl: "https://www.medinovastudio.com",
  generateRobotsTxt: true,
  exclude: [
    "/api/*",
    "/llms.txt",
    "/shop/test",
    "/icon.png",
    "/apple-icon.png",
    "/en/opengraph-image",
    "/fr/opengraph-image",
    "/ar/opengraph-image",
    "/en/agency/opengraph-image",
    "/fr/agency/opengraph-image",
    "/ar/agency/opengraph-image",
    "/en/academy/opengraph-image",
    "/fr/academy/opengraph-image",
    "/ar/academy/opengraph-image",
    "/en/game-development/opengraph-image",
    "/fr/game-development/opengraph-image",
    "/ar/game-development/opengraph-image",
    "/en/who-we-are/opengraph-image",
    "/fr/who-we-are/opengraph-image",
    "/ar/who-we-are/opengraph-image",
  ],
  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
      ...AI_SEARCH_BOTS.map((userAgent) => ({ userAgent, allow: "/" })),
      ...AI_TRAINING_BOTS.map((userAgent) => ({ userAgent, allow: "/" })),
    ],
  },
};
