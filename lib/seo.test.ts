import { describe, expect, it } from "vitest";
import { BLOG_POSTS } from "@/lib/blog";
import { COURSE_CATALOG, COURSE_SLUGS } from "@/lib/courses";
import {
  academySchema,
  courseSchema,
  academyId,
  FOUNDER_ID,
  graphSchema,
} from "@/lib/jsonLd";
import { llmsTxt } from "@/lib/llms";
import { localizedPageMeta, localizedSiteMeta } from "@/lib/metadata";
import { ogCardContent } from "@/lib/og";
import { activeShopProducts } from "@/lib/shop";
import { translations } from "@/lib/i18n";
import { PRICING } from "@/lib/pricing";

const EDUCATION_PATHS = [
  "/",
  "/academy",
  "/agency",
  "/game-development",
  "/who-we-are",
  "/privacy",
  "/terms",
];

function expectSearchDescription(description: string, context: string) {
  expect(description.length, context).toBeGreaterThanOrEqual(25);
  expect(description.length, context).toBeLessThanOrEqual(160);
}

describe("SEO metadata", () => {
  it("keeps homepage titles and descriptions within search-friendly lengths", () => {
    for (const lang of ["en", "fr", "ar"] as const) {
      const meta = localizedSiteMeta(lang);
      expect(meta.title.length, `${lang} / title`).toBeLessThanOrEqual(65);
      expectSearchDescription(meta.description, `${lang} / description`);
    }
    for (const path of EDUCATION_PATHS) {
      for (const lang of ["en", "fr", "ar"] as const) {
        const meta = localizedPageMeta(lang, path);
        expect(meta.title.length, `${lang} ${path} title`).toBeLessThanOrEqual(65);
        expectSearchDescription(meta.description, `${lang} ${path} description`);
      }
    }
  });

  it("positions the English homepage worldwide rather than around Morocco", () => {
    const enHome = localizedSiteMeta("en");
    expect(enHome.title).not.toMatch(/Morocco|Rabat/i);
    expect(enHome.description).not.toMatch(/Morocco|Rabat/i);
    expect(enHome.description).toMatch(/worldwide/i);

    const enHub = translations.en.hub.hero.subheadline;
    expect(enHub).not.toMatch(/Morocco|Rabat/i);
    expect(enHub).toMatch(/worldwide/i);
  });

  it("keeps English course titles concise", () => {
    for (const slug of COURSE_SLUGS) {
      const meta = COURSE_CATALOG.en[slug].meta;
      expect(meta.title.length).toBeLessThanOrEqual(60);
      expectSearchDescription(meta.description, `en course ${slug}`);
    }
  });

  it("keeps every localized course and blog description within 160 characters", () => {
    for (const lang of ["en", "fr", "ar"] as const) {
      expectSearchDescription(
        translations[lang].blog.metaDescription,
        `${lang} blog listing`
      );
      expectSearchDescription(
        translations[lang].shop.metaDescription,
        `${lang} shop listing`
      );
      for (const slug of COURSE_SLUGS) {
        expectSearchDescription(
          COURSE_CATALOG[lang][slug].meta.description,
          `${lang} course ${slug}`
        );
      }
      for (const post of BLOG_POSTS[lang]) {
        expectSearchDescription(post.description, `${lang} blog ${post.slug}`);
      }
      for (const product of activeShopProducts()) {
        expectSearchDescription(
          product.description[lang],
          `${lang} shop product ${product.slug}`
        );
      }
    }
  });

  it("uses render-safe English copy for Arabic Open Graph images", () => {
    const pages = [
      "home",
      "academy",
      "agency",
      "game-development",
      "who-we-are",
    ] as const;
    for (const page of pages) {
      expect(ogCardContent("ar", page)).toEqual(ogCardContent("en", page));
    }
  });
});

describe("blog SEO", () => {
  it("renames academy posts out of in-morocco slugs", () => {
    for (const lang of ["en", "fr", "ar"] as const) {
      const educationSlugs = BLOG_POSTS[lang]
        .map((post) => post.slug)
        .filter((slug) => !slug.startsWith("gta-6-"));
      expect(educationSlugs.every((slug) => !slug.includes("in-morocco"))).toBe(true);
      expect(educationSlugs).toContain("coding-classes-for-kids-online-live");
      expect(educationSlugs).toContain("english-coding-classes-for-kids-online");
    }
  });

  it("keeps article links to pricing and FAQ available", () => {
    expect(translations.en.academy.nav.pricing).toBe("Pricing");
    expect(translations.en.academy.nav.faq).toBe("FAQ");
  });
});

describe("llms.txt", () => {
  const text = llmsTxt();

  it("uses the current Academy Instagram profile throughout site metadata", () => {
    const instagram = "https://www.instagram.com/medinova.academy/";
    for (const lang of ["en", "fr", "ar"] as const) {
      expect(translations[lang].founder.instagram).toBe(instagram);
    }
    expect(text).toContain(`- Instagram: ${instagram}`);
    expect(JSON.stringify(graphSchema())).toContain(instagram);
  });

  it("uses the current academy format and pricing", () => {
    expect(text).toContain(`${PRICING.sessionMinutes} minutes`);
    expect(text).toContain("$79");
    expect(text).toContain("$207");
    expect(text).toContain("$119");
    expect(text).toContain("$297");
    expect(text).toContain("650 MAD");
    expect(text).toContain("1,662 MAD");
    expect(text).toContain("983 MAD");
    expect(text).toContain("2,487 MAD");
    expect(text).toContain("1 or 2 sessions per week");
  });

  it("does not repeat stale trial, pricing or location claims", () => {
    expect(text).not.toMatch(/free trial/i);
    expect(text).not.toMatch(/shared on request/i);
    expect(text).not.toMatch(/90-minute|90 minute/i);
    expect(text).not.toContain("coding-courses-for-kids-in-morocco-online-and-live");
    expect(text).not.toContain("english-coding-classes-for-kids-in-morocco");
  });

  it("lists localized academy and course URLs", () => {
    expect(text).toContain("https://www.medinovastudio.com/en/academy");
    for (const slug of COURSE_SLUGS) {
      expect(text).toContain(`/en/academy/courses/${slug}`);
    }
  });
});

describe("structured data", () => {
  it("gives each locale its own academy entity id", () => {
    expect(academyId("en")).not.toBe(academyId("fr"));
    expect(academySchema("en")["@id"]).toBe(academyId("en"));
    expect(academySchema("fr")["@id"]).toBe(academyId("fr"));
    expect(academySchema("en").areaServed).toBe("Worldwide");
  });

  it("places paid offers on Course with an ISO workload and academy provider", () => {
    const schema = courseSchema("en", "scratch", {
      name: "Scratch",
      description: "Visual programming for kids.",
      age: "7+",
      image: "/images/academy/scratch.webp",
    });

    expect(schema.provider).toEqual({
      "@type": "EducationalOrganization",
      "@id": academyId("en"),
      name: "Medinova Academy",
      url: "https://www.medinovastudio.com/en/academy",
    });
    expect(schema.offers).toHaveLength(4);
    expect(schema.offers.every((offer) => offer.category === "Paid")).toBe(true);
    expect(schema.offers.map((offer) => offer.price)).toEqual(
      expect.arrayContaining(["79", "207", "119", "297"])
    );
    expect(schema.hasCourseInstance.courseWorkload).toBe("PT1H");
    expect("offers" in schema.hasCourseInstance).toBe(false);
    expect(schema.hasCourseInstance.instructor).toEqual({ "@id": FOUNDER_ID });
  });

  it("uses the current pricing currency per locale", () => {
    const arCourse = courseSchema("ar", "scratch", {
      name: "سكراتش",
      description: "برمجة مرئية للأطفال.",
      age: "7+",
      image: "/images/academy/scratch.webp",
    });
    expect(arCourse.offers.every((offer) => offer.priceCurrency === "MAD")).toBe(true);
    expect(arCourse.offers.map((offer) => offer.price)).toEqual(
      expect.arrayContaining(["650", "1662", "983", "2487"])
    );
  });
});
