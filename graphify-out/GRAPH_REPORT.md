# Graph Report - medinova-studio.github.io  (2026-12-18)

## Corpus Check
- 126 files · ~485,788 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 703 nodes · 1351 edges · 42 communities (30 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 5 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `51ec8392`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- jsonLd.ts
- compilerOptions
- dependencies
- DESIGN.md
- devDependencies
- metadata.ts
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
- fix-sitemap.mjs
- og.tsx
- optimize-images.mjs
- generate-icons.mjs
- useLang
- analytics.ts
- translations
- LanguageSuggestion.tsx
- طيح كاووو product assets
- manifest.json
- i18n.ts
- shop/layout.tsx
- test/page.tsx
- blog.ts
- alternatesFor
- Footer.tsx

## God Nodes (most connected - your core abstractions)
1. `useLang()` - 67 edges
2. `Lang` - 26 edges
3. `buildPageMetadata()` - 19 edges
4. `translations` - 18 edges
5. `trackEvent()` - 17 edges
6. `compilerOptions` - 16 edges
7. `Button()` - 15 edges
8. `breadcrumbSchema()` - 13 edges
9. `alternatesFor()` - 13 edges
10. `Reveal()` - 12 edges

## Surprising Connections (you probably didn't know these)
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/game-development/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/page.tsx → lib/metadata.ts
- `Home()` --calls--> `gameListSchema()`  [EXTRACTED]
  app/[lang]/page.tsx → lib/jsonLd.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/who-we-are/page.tsx → lib/metadata.ts

## Import Cycles
- None detected.

## Communities (42 total, 7 thin omitted)

### Community 0 - "jsonLd.ts"
Cohesion: 0.08
Nodes (38): AcademyPage(), AgencyPage(), BlogPostPage(), generateMetadata(), PageProps, GameDevelopmentPage(), generateMetadata(), RootLayout() (+30 more)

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
Nodes (39): autoprefixer, eslint, eslint-config-next, devDependencies, autoprefixer, eslint, eslint-config-next, next-sitemap (+31 more)

### Community 5 - "metadata.ts"
Cohesion: 0.17
Nodes (10): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), DATE_LOCALES, buildPageMetadata(), localizedPageMeta(), PAGE_META (+2 more)

### Community 6 - "courses/[slug]/page.tsx"
Cohesion: 0.10
Nodes (38): COURSE_ACCENTS, COURSE_IMAGES, CoursePage(), PageProps, COURSE_IMAGES, Courses(), Pricing(), trackCheckout() (+30 more)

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
Nodes (20): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, appendGoogleSheetsOrder(), GoogleSheetsOrderError (+12 more)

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
Cohesion: 0.40
Nodes (4): __dirname, LOCALES, sitemapPath, xml

### Community 25 - "og.tsx"
Cohesion: 0.09
Nodes (32): alt, contentType, OpengraphImage(), runtime, size, alt, contentType, OpengraphImage() (+24 more)

### Community 26 - "optimize-images.mjs"
Cohesion: 0.40
Nodes (3): raws, results, ROOT

### Community 27 - "generate-icons.mjs"
Cohesion: 0.29
Nodes (5): logoPng, logoSvgPath, match, root, svg

### Community 28 - "useLang"
Cohesion: 0.06
Nodes (57): generateMetadata(), generateMetadata(), Home(), AnnouncementBar(), FAQ(), FinalCta(), handleSubmit(), Founder() (+49 more)

### Community 29 - "analytics.ts"
Cohesion: 0.06
Nodes (37): ERROR_MESSAGES, FormIconName, getActiveOrderCooldownUntil(), OrderForm(), submitOrder(), OrderResponse, OrderResult, arabic (+29 more)

### Community 30 - "translations"
Cohesion: 0.16
Nodes (17): PageProps, ShopPage(), dynamicParams, generateMetadata(), generateStaticParams(), PageProps, ProductPage(), PRICE_LOCALES (+9 more)

### Community 31 - "LanguageSuggestion.tsx"
Cohesion: 0.25
Nodes (9): CookieConsent(), COPY, detectLang(), FLAGS, hasLangCookie(), LANGUAGE_PROMPT_DISMISSED_EVENT, LANGUAGE_PROMPT_KEY, LanguageSuggestion() (+1 more)

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "i18n.ts"
Cohesion: 0.16
Nodes (14): geist, geistMono, jakarta, viewport, SiteChrome(), Navbar(), ProductCard, AcademyTranslation (+6 more)

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "blog.ts"
Cohesion: 0.09
Nodes (23): AR, BlogPost, BlogSection, EN, FR, HERO, RELATED_STOP_WORDS, relatedBlogPostsFor() (+15 more)

### Community 40 - "alternatesFor"
Cohesion: 0.32
Nodes (7): generateMetadata(), BlogPage(), generateMetadata(), PageProps, generateMetadata(), blogPostsFor(), alternatesFor()

### Community 41 - "Footer.tsx"
Cohesion: 0.48
Nodes (6): ACADEMY_HREFS(), AGENCY_HREFS(), Footer(), GAME_DEV_HREFS(), LEGAL_HREFS(), SOCIAL_LINKS

## Knowledge Gaps
- **291 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+286 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 327 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLang()` connect `useLang` to `jsonLd.ts`, `i18n.ts`, `courses/[slug]/page.tsx`, `Footer.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Why does `Lang` connect `i18n.ts` to `jsonLd.ts`, `metadata.ts`, `courses/[slug]/page.tsx`, `blog.ts`, `alternatesFor`, `useLang`, `translations`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `shopOrderSchema` connect `shopOrder.ts` to `analytics.ts`?**
  _High betweenness centrality (0.011) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _291 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `jsonLd.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08350951374207188 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._