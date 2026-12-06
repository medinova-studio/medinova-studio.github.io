# Graph Report - medinova-studio.github.io  (2026-12-06)

## Corpus Check
- 126 files · ~485,627 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 699 nodes · 1343 edges · 48 communities (36 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5b343b1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- jsonLd.ts
- compilerOptions
- dependencies
- DESIGN.md
- devDependencies
- shop/[slug]/page.tsx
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
- gtaBlog.ts
- Handoff — Medinova Academy funnel audit + build
- proxy.ts
- agency-contact/route.ts
- fix-sitemap.mjs
- og.tsx
- optimize-images.mjs
- generate-icons.mjs
- useLang
- tih-kawooo/page.tsx
- [lang]/layout.tsx
- ConsentAnalytics.tsx
- طيح كاووو product assets
- manifest.json
- metadata.ts
- shop/layout.tsx
- test/page.tsx
- LanguageSuggestion.tsx
- i18n.ts
- alternatesFor
- Footer.tsx
- blog.ts
- courses.ts
- who-we-are/page.tsx
- blog/[slug]/page.tsx
- gameListSchema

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
- `generateMetadata()` --calls--> `alternatesFor()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/metadata.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/privacy/page.tsx → lib/metadata.ts
- `ShopPage()` --calls--> `activeShopProducts()`  [EXTRACTED]
  app/[lang]/shop/page.tsx → lib/shop.ts
- `CoursePage()` --calls--> `isCourseSlug()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/courses.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/metadata.ts

## Import Cycles
- None detected.

## Communities (48 total, 7 thin omitted)

### Community 0 - "jsonLd.ts"
Cohesion: 0.15
Nodes (18): AcademyPage(), AgencyPage(), RootLayout(), ACADEMY_ID, academyNode(), academySchema(), faqSchema(), FOUNDER_ID (+10 more)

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

### Community 5 - "shop/[slug]/page.tsx"
Cohesion: 0.18
Nodes (14): dynamicParams, generateMetadata(), generateStaticParams(), PageProps, ProductPage(), PRICE_LOCALES, ProductPageTemplate(), Props (+6 more)

### Community 6 - "courses/[slug]/page.tsx"
Cohesion: 0.10
Nodes (42): COURSE_ACCENTS, COURSE_IMAGES, generateMetadata(), PageProps, ProductWhatsAppButton(), COURSE_IMAGES, Courses(), FinalCta() (+34 more)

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

### Community 17 - "gtaBlog.ts"
Cohesion: 0.13
Nodes (13): AR, COVER_ART_REVEAL, EN, EXTENDED_LOOK, EXTRA_SECTIONS, FR, GTA_MEDIA, GtaDraft (+5 more)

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
Cohesion: 0.07
Nodes (47): About(), AnnouncementBar(), FAQ(), Founder(), Hero(), trustIcons, stepIcons, Teaching() (+39 more)

### Community 29 - "tih-kawooo/page.tsx"
Cohesion: 0.05
Nodes (42): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, ERROR_MESSAGES, FormIconName (+34 more)

### Community 30 - "[lang]/layout.tsx"
Cohesion: 0.15
Nodes (12): geist, geistMono, jakarta, viewport, CookieConsent(), SiteChrome(), Navbar(), ProductCard (+4 more)

### Community 31 - "ConsentAnalytics.tsx"
Cohesion: 0.27
Nodes (7): RouteTracker(), ConsentAnalytics(), COOKIE_CONSENT_KEY, hasAnalyticsConsent(), FacebookPixel(), TihKawoooMetaPixel(), trackPageView()

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "metadata.ts"
Cohesion: 0.15
Nodes (12): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), buildPageMetadata() (+4 more)

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "LanguageSuggestion.tsx"
Cohesion: 0.29
Nodes (8): COPY, detectLang(), FLAGS, hasLangCookie(), LANGUAGE_PROMPT_DISMISSED_EVENT, LANGUAGE_PROMPT_KEY, LanguageSuggestion(), NATIVE_LABELS

### Community 40 - "i18n.ts"
Cohesion: 0.29
Nodes (6): generateMetadata(), AcademyTranslation, DATE_LOCALES, Lang, Translation, translations

### Community 41 - "alternatesFor"
Cohesion: 0.27
Nodes (8): BlogPage(), generateMetadata(), PageProps, generateMetadata(), PageProps, ShopPage(), blogPostsFor(), alternatesFor()

### Community 42 - "Footer.tsx"
Cohesion: 0.48
Nodes (6): ACADEMY_HREFS(), AGENCY_HREFS(), Footer(), GAME_DEV_HREFS(), LEGAL_HREFS(), SOCIAL_LINKS

### Community 43 - "blog.ts"
Cohesion: 0.18
Nodes (11): ALL_BLOG_SLUGS, AR, BlogPost, BlogSection, EN, FR, HERO, RELATED_STOP_WORDS (+3 more)

### Community 44 - "courses.ts"
Cohesion: 0.27
Nodes (8): AR, COURSE_CATALOG, COURSE_SLUGS, CourseDetail, CourseMap, EN, FR, isCourseSlug()

### Community 45 - "who-we-are/page.tsx"
Cohesion: 0.31
Nodes (7): CoursePage(), WhoWeArePage(), JsonLd(), JsonLdProps, breadcrumbSchema(), courseSchema(), personSchema()

### Community 46 - "blog/[slug]/page.tsx"
Cohesion: 0.36
Nodes (6): BlogPostPage(), generateMetadata(), PageProps, BLOG_POSTS, blogPostBySlug(), articleSchema()

### Community 47 - "gameListSchema"
Cohesion: 0.40
Nodes (5): GameDevelopmentPage(), Home(), gameDevServiceSchema(), gameListSchema(), gameNode()

## Knowledge Gaps
- **289 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+284 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 325 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLang()` connect `useLang` to `Footer.tsx`, `[lang]/layout.tsx`, `courses/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `Lang` connect `i18n.ts` to `jsonLd.ts`, `metadata.ts`, `shop/[slug]/page.tsx`, `courses/[slug]/page.tsx`, `LanguageSuggestion.tsx`, `alternatesFor`, `blog.ts`, `courses.ts`, `who-we-are/page.tsx`, `blog/[slug]/page.tsx`, `gtaBlog.ts`, `useLang`, `[lang]/layout.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _289 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Should `DESIGN.md` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._