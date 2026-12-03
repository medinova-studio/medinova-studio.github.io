# Graph Report - medinova-studio.github.io  (2026-12-03)

## Corpus Check
- 121 files · ~477,097 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 688 nodes · 1313 edges · 47 communities (35 shown, 7 thin omitted)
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
- metadata.ts
- academy/Pricing.tsx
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
- shop/[slug]/page.tsx
- Handoff — Medinova Academy funnel audit + build
- proxy.ts
- agency-contact/route.ts
- fix-sitemap.mjs
- og.tsx
- optimize-images.mjs
- generate-icons.mjs
- game-development/page.tsx
- order-form.tsx
- LanguageContext.tsx
- LanguageSuggestion.tsx
- طيح كاووو product assets
- manifest.json
- gtaBlog.ts
- shop/layout.tsx
- test/page.tsx
- jsonLd.ts
- blog.ts
- courses/[slug]/page.tsx
- blog/[slug]/page.tsx
- Footer.tsx
- alternatesFor
- who-we-are/page.tsx
- courses.ts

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
  app/[lang]/who-we-are/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `alternatesFor()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/metadata.ts
- `AcademyPage()` --calls--> `academySchema()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/jsonLd.ts
- `AcademyPage()` --calls--> `breadcrumbSchema()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/jsonLd.ts

## Import Cycles
- None detected.

## Communities (47 total, 7 thin omitted)

### Community 0 - "useLang"
Cohesion: 0.11
Nodes (24): AnnouncementBar(), FAQ(), Founder(), Hero(), trustIcons, stepIcons, Teaching(), itemIcons (+16 more)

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
Cohesion: 0.14
Nodes (14): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), DATE_LOCALES (+6 more)

### Community 6 - "academy/Pricing.tsx"
Cohesion: 0.12
Nodes (36): COURSE_IMAGES, Courses(), FinalCta(), handleSubmit(), Pricing(), trackCheckout(), StickyCta(), WhatsAppCta() (+28 more)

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

### Community 17 - "shop/[slug]/page.tsx"
Cohesion: 0.16
Nodes (16): PageProps, ShopPage(), dynamicParams, generateMetadata(), generateStaticParams(), PageProps, ProductPage(), PRICE_LOCALES (+8 more)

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

### Community 28 - "game-development/page.tsx"
Cohesion: 0.12
Nodes (24): GameDevelopmentPage(), Home(), buildSchema(), Contact(), FormValues, Founder(), GameServices(), Hero() (+16 more)

### Community 29 - "order-form.tsx"
Cohesion: 0.06
Nodes (38): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, ERROR_MESSAGES, FormIconName (+30 more)

### Community 30 - "LanguageContext.tsx"
Cohesion: 0.18
Nodes (14): geist, geistMono, jakarta, viewport, ProductCard, AcademyTranslation, Lang, LANG_LABELS (+6 more)

### Community 31 - "LanguageSuggestion.tsx"
Cohesion: 0.15
Nodes (15): RouteTracker(), ConsentAnalytics(), COOKIE_CONSENT_KEY, hasAnalyticsConsent(), CookieConsent(), COPY, FacebookPixel(), detectLang() (+7 more)

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "gtaBlog.ts"
Cohesion: 0.13
Nodes (13): AR, COVER_ART_REVEAL, EN, EXTENDED_LOOK, EXTRA_SECTIONS, FR, GTA_MEDIA, GtaDraft (+5 more)

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "jsonLd.ts"
Cohesion: 0.17
Nodes (16): RootLayout(), WhoWeArePage(), ACADEMY_ID, academyNode(), academySchema(), FOUNDER_ID, graphSchema(), ORG_ID (+8 more)

### Community 40 - "blog.ts"
Cohesion: 0.17
Nodes (13): ALL_BLOG_SLUGS, AR, BLOG_POSTS, BlogPost, BlogSection, EN, FR, HERO (+5 more)

### Community 41 - "courses/[slug]/page.tsx"
Cohesion: 0.24
Nodes (9): COURSE_ACCENTS, COURSE_IMAGES, CoursePage(), PageProps, ViewContent(), trackViewContent(), isCourseSlug(), breadcrumbSchema() (+1 more)

### Community 42 - "blog/[slug]/page.tsx"
Cohesion: 0.25
Nodes (9): AcademyPage(), AgencyPage(), BlogPostPage(), generateMetadata(), PageProps, blogPostBySlug(), articleSchema(), faqSchema() (+1 more)

### Community 43 - "Footer.tsx"
Cohesion: 0.31
Nodes (8): ACADEMY_HREFS(), AGENCY_HREFS(), Footer(), GAME_DEV_HREFS(), LEGAL_HREFS(), SOCIAL_LINKS, SiteChrome(), Navbar()

### Community 44 - "alternatesFor"
Cohesion: 0.32
Nodes (7): generateMetadata(), BlogPage(), generateMetadata(), PageProps, generateMetadata(), blogPostsFor(), alternatesFor()

### Community 45 - "who-we-are/page.tsx"
Cohesion: 0.38
Nodes (4): generateMetadata(), About(), JsonLd(), JsonLdProps

### Community 46 - "courses.ts"
Cohesion: 0.29
Nodes (6): AR, COURSE_SLUGS, CourseDetail, CourseMap, EN, FR

## Knowledge Gaps
- **289 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+284 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 325 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lang` connect `LanguageContext.tsx` to `useLang`, `gtaBlog.ts`, `metadata.ts`, `academy/Pricing.tsx`, `jsonLd.ts`, `blog.ts`, `courses/[slug]/page.tsx`, `blog/[slug]/page.tsx`, `alternatesFor`, `who-we-are/page.tsx`, `courses.ts`, `shop/[slug]/page.tsx`, `game-development/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `useLang()` connect `useLang` to `academy/Pricing.tsx`, `Footer.tsx`, `who-we-are/page.tsx`, `game-development/page.tsx`, `LanguageContext.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **Why does `dependencies` connect `dependencies` to `devDependencies`?**
  _High betweenness centrality (0.007) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _289 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useLang` be split into smaller, more focused modules?**
  _Cohesion score 0.10609756097560975 - nodes in this community are weakly interconnected._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._