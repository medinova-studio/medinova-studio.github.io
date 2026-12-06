# Graph Report - medinova-studio.github.io  (2026-12-03)

## Corpus Check
- 125 files · ~486,233 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 698 nodes · 1339 edges · 41 communities (29 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS · INFERRED: 4 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `885b89e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- jsonLd.ts
- compilerOptions
- dependencies
- DESIGN.md
- devDependencies
- i18n.ts
- academy/page.tsx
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
- order-form.tsx
- blog/[slug]/page.tsx
- LanguageSuggestion.tsx
- طيح كاووو product assets
- manifest.json
- blog.ts
- shop/layout.tsx
- test/page.tsx
- courses.ts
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
- `CoursePage()` --calls--> `breadcrumbSchema()`  [EXTRACTED]
  app/[lang]/academy/courses/[slug]/page.tsx → lib/jsonLd.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/metadata.ts
- `AcademyPage()` --calls--> `academySchema()`  [EXTRACTED]
  app/[lang]/academy/page.tsx → lib/jsonLd.ts
- `generateMetadata()` --calls--> `buildPageMetadata()`  [EXTRACTED]
  app/[lang]/agency/page.tsx → lib/metadata.ts

## Import Cycles
- None detected.

## Communities (41 total, 7 thin omitted)

### Community 0 - "jsonLd.ts"
Cohesion: 0.17
Nodes (16): RootLayout(), WhoWeArePage(), ACADEMY_ID, academyNode(), academySchema(), FOUNDER_ID, graphSchema(), ORG_ID (+8 more)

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

### Community 5 - "i18n.ts"
Cohesion: 0.06
Nodes (49): generateMetadata(), generateMetadata(), generateMetadata(), BlogPage(), generateMetadata(), PageProps, generateMetadata(), geist (+41 more)

### Community 6 - "academy/page.tsx"
Cohesion: 0.09
Nodes (45): COURSE_ACCENTS, COURSE_IMAGES, PageProps, submitOrder(), COURSE_IMAGES, Courses(), FAQ(), FinalCta() (+37 more)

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
Nodes (48): About(), AnnouncementBar(), Founder(), Hero(), trustIcons, itemIcons, Why(), GAME_IMAGES (+40 more)

### Community 29 - "order-form.tsx"
Cohesion: 0.06
Nodes (40): ERROR_STATUS, POST(), runtime, ERROR_STATUS, POST(), runtime, ERROR_MESSAGES, FormIconName (+32 more)

### Community 30 - "blog/[slug]/page.tsx"
Cohesion: 0.27
Nodes (10): AcademyPage(), AgencyPage(), BlogPostPage(), generateMetadata(), PageProps, blogPostBySlug(), articleSchema(), breadcrumbSchema() (+2 more)

### Community 31 - "LanguageSuggestion.tsx"
Cohesion: 0.09
Nodes (24): RouteTracker(), ConsentAnalytics(), COOKIE_CONSENT_KEY, hasAnalyticsConsent(), CookieConsent(), COPY, FacebookPixel(), ACADEMY_HREFS() (+16 more)

### Community 34 - "طيح كاووو product assets"
Cohesion: 0.50
Nodes (3): Current asset dimensions, Folders, طيح كاووو product assets

### Community 36 - "blog.ts"
Cohesion: 0.17
Nodes (13): ALL_BLOG_SLUGS, AR, BLOG_POSTS, BlogPost, BlogSection, EN, FR, HERO (+5 more)

### Community 37 - "shop/layout.tsx"
Cohesion: 0.33
Nodes (4): geist, geistMono, jakarta, metadata

### Community 38 - "test/page.tsx"
Cohesion: 0.40
Nodes (3): ERROR_MESSAGES, ShopConnectionTestPage(), TestResult

### Community 39 - "courses.ts"
Cohesion: 0.20
Nodes (9): CoursePage(), AR, CourseDetail, CourseMap, CourseSlug, EN, FR, isCourseSlug() (+1 more)

### Community 40 - "gameListSchema"
Cohesion: 0.40
Nodes (5): GameDevelopmentPage(), Home(), gameDevServiceSchema(), gameListSchema(), gameNode()

## Knowledge Gaps
- **290 isolated node(s):** `$schema`, `.opencode/plugins/graphify.js`, `lsp`, `COURSE_IMAGES`, `COURSE_ACCENTS` (+285 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 326 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `useLang()` connect `useLang` to `i18n.ts`, `academy/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `Lang` connect `i18n.ts` to `jsonLd.ts`, `blog.ts`, `academy/page.tsx`, `courses.ts`, `gtaBlog.ts`, `useLang`, `blog/[slug]/page.tsx`, `LanguageSuggestion.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `$schema`, `.opencode/plugins/graphify.js`, `lsp` to the rest of the system?**
  _290 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `compilerOptions` be split into smaller, more focused modules?**
  _Cohesion score 0.07142857142857142 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.06060606060606061 - nodes in this community are weakly interconnected._
- **Should `DESIGN.md` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `devDependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._