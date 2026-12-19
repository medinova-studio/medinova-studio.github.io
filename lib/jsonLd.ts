import { translations, type Lang } from "@/lib/i18n";
import { COURSE_SLUGS } from "@/lib/courses";
import {
  CADENCES,
  currencyFor,
  INTENSITIES,
  priceTable,
  PRICING,
} from "@/lib/pricing";

export const SITE_URL = "https://www.medinovastudio.com";

export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/#founder`;

/**
 * Localized academy entity id. The academy URL, name and description change per
 * locale, so each locale gets its own stable entity instead of reusing one
 * `@id` with conflicting URLs across en/fr/ar pages.
 */
export function academyId(lang: Lang = "en") {
  return `${SITE_URL}/${lang}/academy#academy`;
}

/** ISO 8601 duration for one live session, e.g. PT1H for 60 minutes. */
function sessionDurationIso() {
  return PRICING.sessionMinutes % 60 === 0
    ? `PT${PRICING.sessionMinutes / 60}H`
    : `PT${PRICING.sessionMinutes}M`;
}

const sameAs = [
  "https://www.linkedin.com/company/medinova-studio/",
  "https://x.com/medinovastudio",
  "https://www.youtube.com/@MedinovaStudio",
  "https://github.com/medinova-studio",
  "https://www.instagram.com/medinova.academy/",
  "https://medinova.itch.io/",
];

/**
 * Course titles are no longer mapped back to slugs anywhere. `academyNode` used
 * to call `courseSlug(course.name)` to rebuild a URL from a display name, which
 * silently produced a broken URL for any locale whose names are not English.
 * Course identity now flows from the `COURSE_SLUGS` key itself.
 */

function personNode() {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: "Mounir Abbotti",
    jobTitle: "Founder, Lead Systems Engineer & Lead Instructor",
    description:
      "Founder of Medinova Studio, game developer and live online coding instructor for learners aged 7+ in English, French and Arabic.",
    worksFor: { "@id": ORG_ID },
    url: `${SITE_URL}/en/who-we-are`,
    image: `${SITE_URL}/images/Founder.webp`,
    sameAs: [
      "https://www.linkedin.com/in/mouunirdev/",
      "https://www.instagram.com/medinova.academy/",
    ],
    knowsAbout: [
      "Unity C# Game Development",
      "Game Physics",
      "WebGL",
      "Game Design",
      "Coding Education for Kids",
      "Online Teaching",
      "Scratch Programming",
      "Python Programming",
      "Roblox Game Development",
      "Web Development",
    ],
  };
}

function orgNode() {
  return {
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORG_ID,
    name: "Medinova Studio",
    legalName: "Medinova Studio",
    alternateName: "Medinova Growth",
    description:
      "Medinova Studio is an active game development studio and online coding academy based in Kenitra, Morocco, working with clients and learners worldwide. We ship custom Unity C# games, AR/VR and WebGL experiences, AI-driven digital growth systems, and live online coding tracks in Scratch, Python and Unity C# for kids and adults.",
    url: SITE_URL,
    foundingDate: "2026",
    founder: { "@id": FOUNDER_ID },
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/logo.svg`,
    },
    image: `${SITE_URL}/images/logo.svg`,
    email: "contact@medinovastudio.com",
    telephone: "+212703702976",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+212703702976",
      contactType: "sales",
      areaServed: "MA",
      availableLanguage: ["en", "fr", "ar"],
    },
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "31 Rue Martir Abd Eslam Ben Mohammed, Bureau N°2, Val Fleury, Résidence Riad Zayton",
      addressLocality: "Kenitra",
      addressRegion: "Rabat-Salé-Kénitra",
      addressCountry: "MA",
    },
    areaServed: [
      { "@type": "City", name: "Rabat" },
      { "@type": "City", name: "Casablanca" },
      { "@type": "Country", name: "Morocco" },
      { "@type": "AdministrativeArea", name: "North Africa" },
      { "@type": "Place", name: "Worldwide" },
    ],
    knowsAbout: [
      "Unity C# Game Development",
      "AR/VR Simulations",
      "WebGL Game Portals",
      "AI Acquisition Systems",
      "B2B Digital Growth",
      "Coding Education for Kids & Adults",
    ],
    sameAs,
  };
}

/**
 * One Offer per intensity (1 or 2 sessions/week) x cadence (monthly or 3 months
 * prepaid), priced in the locale's currency (USD for en/fr, MAD for ar).
 */
function academyOffers(lang: Lang, url?: string) {
  const { pricing } = translations[lang].academy;
  const table = priceTable(lang);
  const currency = currencyFor(lang);

  return INTENSITIES.flatMap((intensity) =>
    CADENCES.map((cadence) => ({
      "@type": "Offer",
      name: `${
        intensity === "two" ? pricing.intensityTwo : pricing.intensityOne
      } — ${cadence === "monthly" ? pricing.monthlyLabel : pricing.termLabel}`,
      category: "Paid",
      availability: "InStock",
      price: String(table[intensity][cadence]),
      priceCurrency: currency,
      ...(url ? { url } : {}),
    }))
  );
}

function academyNode(lang: Lang) {
  const t = translations[lang].academy;
  const academyUrl = `${SITE_URL}/${lang}/academy`;
  return {
    "@type": "EducationalOrganization",
    "@id": academyId(lang),
    name: "Medinova Academy",
    url: academyUrl,
    parentOrganization: { "@id": ORG_ID },
    founder: { "@id": FOUNDER_ID },
    sameAs,
    description:
      "Practical technology and coding education for learners aged 7+, taught live online by the founder of Medinova Studio for students anywhere in the world. Courses in digital essentials, Scratch, Python, Roblox, Unity & C#, web development and creative design.",
    email: "contact@medinovastudio.com",
    telephone: "+212703702976",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "admissions",
      email: "contact@medinovastudio.com",
      telephone: "+212703702976",
      availableLanguage: ["en", "fr", "ar"],
      areaServed: "Worldwide",
    },
    areaServed: "Worldwide",
    // Offers the real prices for both intensities and cadences. Previously every
    // course was advertised with no price at all, which reads as free or
    // unpriced to consumers and search engines alike.
    hasCourse: COURSE_SLUGS.map((slug) => {
      const course = t.courses.items[slug];
      const courseUrl = `${SITE_URL}/${lang}/academy/courses/${slug}`;
      return {
        "@type": "Course",
        "@id": courseUrl,
        name: course.name,
        description: course.desc,
        url: courseUrl,
        provider: { "@id": academyId(lang) },
        typicalAgeRange: course.age,
        inLanguage: lang,
        // Google Course structured data expects offers on the Course itself and
        // an ISO 8601 duration on the CourseInstance, not prose.
        offers: academyOffers(lang, courseUrl),
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          courseWorkload: sessionDurationIso(),
          location: { "@type": "VirtualLocation" },
          instructor: { "@id": FOUNDER_ID },
        },
      };
    }),
    hasCredential: COURSE_SLUGS.map((slug) => ({
      "@type": "EducationalOccupationalCredential",
      name: `Certificate of Completion — ${t.courses.items[slug].name}`,
      credentialCategory: "certificate",
    })),
  };
}

function webSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: "Medinova Studio",
    url: SITE_URL,
    publisher: { "@id": ORG_ID },
    inLanguage: ["en", "fr", "ar"],
  };
}

function gameNode() {
  const games = translations.en.portfolio.games;
  return games.map((game) => ({
    "@type": ["SoftwareApplication", "VideoGame"],
    name: game.title,
    description: game.description,
    url: game.link,
    image: game.gallery.map((g) => `${SITE_URL}${g}`),
    applicationCategory: "GameApplication",
    operatingSystem: "iOS",
    genre: game.badges.filter(
      (b) => !/iOS|PC|WebGL/i.test(b)
    ),
    offers: {
      "@type": "Offer",
      url: game.link,
      price: "0",
      priceCurrency: "USD",
    },
    author: { "@id": ORG_ID },
  }));
}

export function gameListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Published Games by Medinova Studio",
    itemListElement: gameNode().map((game, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: game,
    })),
  };
}

export function graphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [orgNode(), webSiteNode(), personNode()],
  };
}

export function organizationSchema() {
  return { "@context": "https://schema.org", ...orgNode() };
}

export function webSiteSchema() {
  return { "@context": "https://schema.org", ...webSiteNode() };
}

export function academySchema(lang: Lang = "en") {
  return { "@context": "https://schema.org", ...academyNode(lang) };
}

export function personSchema() {
  return { "@context": "https://schema.org", ...personNode() };
}

export function courseSchema(
  lang: Lang,
  slug: string,
  data: {
    name: string;
    description: string;
    age: string;
    image: string;
  }
) {
  const courseUrl = `${SITE_URL}/${lang}/academy/courses/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": courseUrl,
    name: data.name,
    description: data.description,
    url: courseUrl,
    image: `${SITE_URL}${data.image}`,
    provider: {
      "@type": "EducationalOrganization",
      "@id": academyId(lang),
      name: "Medinova Academy",
      url: `${SITE_URL}/${lang}/academy`,
    },
    educationalLevel: "K-12 and teen learning",
    typicalAgeRange: data.age,
    inLanguage: lang,
    teaches: ["Coding", "Programming", "Game Development", "Problem Solving"],
    // Both intensities and both cadences are listed at Course level, which is
    // where Google's Course structured data expects `offers`.
    offers: academyOffers(lang, courseUrl),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Online",
      courseWorkload: sessionDurationIso(),
      location: { "@type": "VirtualLocation" },
      instructor: { "@id": FOUNDER_ID },
    },
  };
}

export function articleSchema(
  data: {
    title: string;
    description: string;
    url: string;
    image: string;
    datePublished: string;
    dateModified?: string;
    inLanguage?: string;
  }
) {
  const image = data.image.startsWith("http")
    ? data.image
    : `${SITE_URL}${data.image}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.title,
    description: data.description,
    image,
    datePublished: data.datePublished,
    dateModified: data.dateModified ?? data.datePublished,
    inLanguage: data.inLanguage ?? "en",
    author: {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: "Mounir Abbotti",
      url: `${SITE_URL}/en/who-we-are`,
    },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: data.url,
  };
}

export function serviceSchema(lang: Lang = "en") {
  const t = translations[lang].agency;
  const url = `${SITE_URL}/${lang}/agency`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    serviceType: "B2B Digital Growth & AI Automation",
    name: "Medinova Growth — 360° Digital Growth & AI Automation Agency",
    url,
    provider: { "@id": ORG_ID },
    areaServed: ["MA", "North Africa", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Medinova Growth Packages",
      itemListElement: t.pricing.plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        description: plan.tagline,
        category: plan.badge || "Growth Package",
        itemOffered: {
          "@type": "Service",
          serviceType: plan.name,
          description: plan.features.join(". "),
        },
      })),
    },
  };
}

export function gameDevServiceSchema(lang: Lang = "en") {
  const t = translations[lang].services;
  const url = `${SITE_URL}/${lang}/game-development`;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    serviceType: "Custom Game Development & Engineering",
    name: "Medinova Studio — Game Development Agency",
    url,
    provider: { "@id": ORG_ID },
    areaServed: ["MA", "North Africa", "Worldwide"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Custom Game Engineering Offers",
      itemListElement: t.cards.map((card) => ({
        "@type": "Offer",
        name: card.title,
        category: card.enterprise ? "Enterprise" : card.price,
        itemOffered: {
          "@type": "Service",
          serviceType: card.title,
          description: card.description,
        },
      })),
    },
  };
}

export function collectionPageSchema(data: {
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  items: { name: string; url: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": data.url,
    name: data.name,
    description: data.description,
    url: data.url,
    inLanguage: data.inLanguage,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    mainEntity: {
      "@type": "ItemList",
      name: data.name,
      numberOfItems: data.items.length,
      itemListElement: data.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: item.url,
        name: item.name,
      })),
    },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };
}