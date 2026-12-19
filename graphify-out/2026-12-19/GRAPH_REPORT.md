# Graph Report - medinova-studio.github.io  (2026-12-19)

## Corpus Check
- 131 files · ~494,698 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 749 nodes · 1525 edges · 42 communities (30 shown, 8 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e237d172`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- blog.ts
- compilerOptions
- dependencies
- DESIGN.md
- devDependencies
- i18n.ts
- courses/[slug]/page.tsx
- vercel.json
- graphify.js
- next.config.mjs
- next-env.d.ts
- postcss.config.mjs
- tailwind.config.ts
- opencode.ai/DESIGN.md
- Web Deployment Diagnostics
- opencode.json
- AGENTS.md
- shopOrder.ts
- Handoff — Medinova Academy funnel audit + build
- proxy.ts
- agency-contact/route.ts
- next-sitemap.config.js
- fix-sitemap.mjs
- og.tsx
- optimize-images.mjs
- generate-icons.mjs
- useLang
- analytics.ts
- shop/[slug]/page.tsx
- LanguageSuggestion.tsx
- طيح كاووو product assets
- manifest.json
- indexnow.mjs
- shop/layout.tsx
- test/page.tsx
- jsonLd.ts
- alternatesFor
- blog/[slug]/page.tsx

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 67 edges
2. `Lang` - 26 edges
3. `planPrice()` - 22 edges
4. `translations` - 20 edges
5. `buildPageMetadata()` - 19 edges
6. `trackEvent()` - 17 edges
7. `Pricing()` - 16 edges
8. `compilerOptions` - 16 edges
9. `Button()` - 15 edges
10. `breadcrumbSchema()` - 13 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `alternatesFor()`  [EXTRACTED]
  app/[lang]/shop/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `alternatesFor()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/metadata.ts
- `CoursePage()` --calls--> `breadcrumbSchema()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/jsonLd.ts
- `CoursePage()` --calls--> `courseSchema()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/jsonLd.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/metadata.ts

## Import Cycles
- None detected.

## Communities (42 total, 8 thin omitted)

### Community 0 - "blog.ts"
Cohesion: 0.08
Nodes (26): ALL_BLOG_SLUGS, AR, BLOG_POSTS, BlogPost, BlogSection, EN, FR, HERO (+18 more)

### Community 1 - "compilerOptions"
Cohesion: 0.07
Nodes (27): dom, dom.iterable, esnext, .next/dev/types/**/*.ts, next-env.d.ts, .next/types/**/*.ts, node_modules, **/*.ts (+19 more)

### Community 2 - "dependencies"
Cohesion: 0.06
Nodes (33): class-variance-authority, clsx, googleapis, @hookform/resolvers, lucide-react, @netlify/plugin-nextjs, @next/third-parties, dependencies (+25 more)

### Community 3 - "DESIGN.md"
Cohesion: 0.05
Nodes (37): Brand & Accent, Buttons, Colors, Components, Do, Do's and Don'ts, Don't, Elevation & Depth (+29 more)

### Community 4 - "devDependencies"
Cohesion: 0.05
Nodes (40): autoprefixer, eslint, eslint-config-next, devDependencies, autoprefixer, eslint, eslint-config-next, next-sitemap (+32 more)

### Community 5 - "i18n.ts"
Cohesion: 0.10
Nodes (22): generateMetadata(), generateMetadata(), generateMetadata(), geist, geistMono, generateMetadata(), jakarta, viewport (+14 more)

### Community 6 - "courses/[slug]/page.tsx"
Cohesion: 0.08
Nodes (61): COURSE_ACCENTS, COURSE_IMAGES, CoursePage(), PageProps, dynamic, GET(), AcademyEnrollContext, AcademyEnrollProvider() (+53 more)

### Community 7 - "vercel.json"
Cohesion: 0.33
Nodes (5): buildCommand, framework, headers, installCommand, outputDirectory

### Community 13 - "opencode.ai/DESIGN.md"
Cohesion: 0.05
Nodes (38): Badges & Chips, Border Radius Scale, Brand & Accent, Breakpoints, Buttons, Cards & Containers, Collapsing Strategy, Colors (+30 more)

### Community 15 - "opencode.json"
Cohesion: 0.40
Nodes (4): lsp, plugin, $schema, .opencode/plugins/graphify.js

### Community 16 - "AGENTS.md"
Cohesion: 0.50
Nodes (3): graphify, This is NOT the Next.js you know, UI Design

### Community 17 - "shopOrder.ts"
Cohesion: 0.12
Nodes (21): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, appendGoogleSheetsOrder(), GoogleSheetsOrderError (+13 more)

### Community 18 - "Handoff — Medinova Academy funnel audit + build"
Cohesion: 0.22
Nodes (8): Audit findings (confirmed), Decisions locked, Goal, Handoff — Medinova Academy funnel audit + build, Pending from user (blockers to execute), Plan, Project facts (verified), When we resume

### Community 19 - "proxy.ts"
Cohesion: 0.67
Nodes (3): getPreferredLocale(), LOCALES, proxy()

### Community 20 - "agency-contact/route.ts"
Cohesion: 0.17
Nodes (16): getClientIp(), ipHits, isRateLimited(), POST(), pruneHits(), row(), runtime, sanitizeSubjectPart() (+8 more)

### Community 23 - "fix-sitemap.mjs"
Cohesion: 0.33
Nodes (4): __dirname, LOCALES, sitemapPath, xml

### Community 25 - "og.tsx"
Cohesion: 0.08
Nodes (33): alt, contentType, OpengraphImage(), runtime, size, alt, contentType, OpengraphImage() (+25 more)

### Community 26 - "optimize-images.mjs"
Cohesion: 0.40
Nodes (3): raws, results, ROOT

### Community 27 - "generate-icons.mjs"
Cohesion: 0.29
Nodes (5): logoPng, logoSvgPath, match, root, svg

### Community 28 - "useLang"
Cohesion: 0.07
Nodes (53): AnnouncementBar(), Founder(), Hero(), trustIcons, itemIcons, Why(), GAME_IMAGES, Work() (+45 more)

### Community 29 - "analytics.ts"
Cohesion: 0.06
Nodes (38): ERROR_MESSAGES, FormIconName, getActiveOrderCooldownUntil(), OrderForm(), submitOrder(), OrderResponse, OrderResult, arabic (+30 more)

### Community 30 - "shop/[slug]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), PageProps, ShopPage(), dynamicParams, generateMetadata(), generateStaticParams(), PageProps, ProductPage() (+9 more)

### Community 31 - "LanguageSuggestion.tsx"
Cohesion: 0.12
Nodes (19): CookieConsent(), COPY, ACADEMY_HREFS(), AGENCY_HREFS(), Footer(), GAME_DEV_HREFS(), LEGAL_HREFS(), SOCIAL_LINKS (+11 more)

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "indexnow.mjs"
Cohesion: 0.33
Nodes (5): __dirname, KEY, root, sitemap, urlList

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "jsonLd.ts"
Cohesion: 0.12
Nodes (25): GameDevelopmentPage(), RootLayout(), Home(), academyId(), academyNode(), academyOffers(), academySchema(), courseSchema() (+17 more)

### Community 40 - "alternatesFor"
Cohesion: 0.38
Nodes (6): generateMetadata(), BlogPage(), generateMetadata(), PageProps, blogPostsFor(), alternatesFor()

### Community 41 - "blog/[slug]/page.tsx"
Cohesion: 0.20
Nodes (13): AcademyPage(), AgencyPage(), BlogPostPage(), generateMetadata(), PageProps, WhoWeArePage(), About(), blogPostBySlug() (+5 more)

## Knowledge Gaps
- **304 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+299 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 346 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLang()` connect `useLang` to `blog/[slug]/page.tsx`, `courses/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **Why does `Lang` connect `i18n.ts` to `blog.ts`, `courses/[slug]/page.tsx`, `jsonLd.ts`, `alternatesFor`, `blog/[slug]/page.tsx`, `useLang`, `shop/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **Why does `LANGS` connect `og.tsx` to `courses/[slug]/page.tsx`, `i18n.ts`, `shop/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _304 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `blog.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08275862068965517 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._