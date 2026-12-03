# Graph Report - medinova-studio.github.io  (2026-12-02)

## Corpus Check
- 119 files · ~407,998 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 680 nodes · 1296 edges · 41 communities (29 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0b8451b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useLang
- compilerOptions
- dependencies
- DESIGN.md
- devDependencies
- jsonLd.ts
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
- i18n.ts
- Handoff — Medinova Academy funnel audit + build
- proxy.ts
- agency-contact/route.ts
- fix-sitemap.mjs
- og.tsx
- optimize-images.mjs
- generate-icons.mjs
- metadata.ts
- order-form.tsx
- [lang]/layout.tsx
- LanguageSuggestion.tsx
- طيح كاووو product assets
- manifest.json
- blog/[slug]/page.tsx
- shop/layout.tsx
- test/page.tsx
- academy/page.tsx
- shop/[slug]/page.tsx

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
  app/[lang]/agency/page.tsx → lib/metadata.ts
- `ShopPage()` --calls--> `activeShopProducts()`  [EXTRACTED]
  app/[lang]/shop/page.tsx → lib/shop.ts
- `generateMetadata()` --calls--> `alternatesFor()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/metadata.ts
- `CoursePage()` --calls--> `breadcrumbSchema()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/jsonLd.ts

## Import Cycles
- None detected.

## Communities (41 total, 7 thin omitted)

### Community 0 - "useLang"
Cohesion: 0.06
Nodes (49): About(), AnnouncementBar(), FAQ(), Founder(), Hero(), trustIcons, stepIcons, Teaching() (+41 more)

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

### Community 5 - "jsonLd.ts"
Cohesion: 0.16
Nodes (17): GameDevelopmentPage(), RootLayout(), Home(), ACADEMY_ID, FOUNDER_ID, gameDevServiceSchema(), gameListSchema(), gameNode() (+9 more)

### Community 6 - "courses/[slug]/page.tsx"
Cohesion: 0.09
Nodes (47): COURSE_ACCENTS, COURSE_IMAGES, CoursePage(), PageProps, COURSE_IMAGES, Courses(), FinalCta(), handleSubmit() (+39 more)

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

### Community 17 - "i18n.ts"
Cohesion: 0.20
Nodes (10): ProductCard, PRICE_LOCALES, Props, AcademyTranslation, DATE_LOCALES, Lang, LANG_LABELS, LANGS (+2 more)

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

### Community 28 - "metadata.ts"
Cohesion: 0.15
Nodes (13): generateMetadata(), BlogPage(), generateMetadata(), PageProps, generateMetadata(), PageProps, ShopPage(), blogPostsFor() (+5 more)

### Community 29 - "order-form.tsx"
Cohesion: 0.07
Nodes (33): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, ERROR_MESSAGES, FormIconName (+25 more)

### Community 30 - "[lang]/layout.tsx"
Cohesion: 0.14
Nodes (13): generateMetadata(), geist, geistMono, generateMetadata(), jakarta, viewport, generateMetadata(), generateMetadata() (+5 more)

### Community 31 - "LanguageSuggestion.tsx"
Cohesion: 0.10
Nodes (23): RouteTracker(), ConsentAnalytics(), COOKIE_CONSENT_KEY, hasAnalyticsConsent(), CookieConsent(), COPY, FacebookPixel(), ACADEMY_HREFS() (+15 more)

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "blog/[slug]/page.tsx"
Cohesion: 0.08
Nodes (31): BlogPostPage(), generateMetadata(), PageProps, ALL_BLOG_SLUGS, AR, BLOG_POSTS, BlogPost, blogPostBySlug() (+23 more)

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "academy/page.tsx"
Cohesion: 0.22
Nodes (13): AcademyPage(), generateMetadata(), AgencyPage(), generateMetadata(), WhoWeArePage(), JsonLd(), JsonLdProps, academyNode() (+5 more)

### Community 40 - "shop/[slug]/page.tsx"
Cohesion: 0.21
Nodes (12): dynamicParams, generateMetadata(), generateStaticParams(), PageProps, ProductPage(), ProductPageTemplate(), activeShopProducts(), SHOP_LAUNCH_MARKET (+4 more)

## Knowledge Gaps
- **287 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+282 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 322 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lang` connect `i18n.ts` to `useLang`, `blog/[slug]/page.tsx`, `jsonLd.ts`, `courses/[slug]/page.tsx`, `academy/page.tsx`, `shop/[slug]/page.tsx`, `metadata.ts`, `[lang]/layout.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **Why does `useLang()` connect `useLang` to `i18n.ts`, `courses/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `devDependencies`?**
  _High betweenness centrality (0.008) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _287 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useLang` be split into smaller, more focused modules?**
  _Cohesion score 0.06413730803974707 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._