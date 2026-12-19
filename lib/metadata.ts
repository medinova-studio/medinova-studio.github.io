import type { Metadata } from "next";
import { Lang } from "@/lib/i18n";

const SITE = "https://www.medinovastudio.com";

type PageMeta = { title: string; description: string };

const SITE_META: Record<Lang, PageMeta> = {
  en: {
    title: "Medinova Studio — Game Dev Studio & Online Coding Academy",
    description:
      "Independent game development studio and live online coding academy for ages 7+. Unity C# games, AR/VR, growth systems and coding courses worldwide.",
  },
  fr: {
    title: "Medinova Studio — Studio de jeux & académie de code",
    description:
      "Studio de jeux indépendant et académie de code en ligne dès 7 ans : jeux Unity C#, AR/VR, croissance B2B et cours de code pour apprenants du monde entier.",
  },
  ar: {
    title: "Medinova Studio — استوديو ألعاب وأكاديمية برمجة عبر الإنترنت",
    description:
      "استوديو مستقل لتطوير الألعاب وأكاديمية برمجة مباشرة عبر الإنترنت من سن 7 سنوات: ألعاب Unity C# وتجارب AR/VR وأنظمة نمو ودورات برمجة للمتعلمين حول العالم.",
  },
};

const PAGE_META: Record<
  string,
  Record<Lang, PageMeta>
> = {
  "/academy": {
    en: {
      title: "Online Coding Classes for Kids (7+) | Medinova Academy",
      description:
        "Live online coding classes for kids and teens ages 7+: Scratch, Python, Roblox, Unity, web development and design, taught in English by a studio founder.",
    },
    fr: {
      title: "Cours de code en ligne pour enfants (7+) | Medinova Academy",
      description:
        "Cours de code et de jeux en direct pour enfants et ados dès 7 ans : Scratch, Python, Roblox, Unity, web et design — en ligne, partout dans le monde.",
    },
    ar: {
      title: "دورات برمجة وتطوير ألعاب مباشرة للأطفال (7+) | أكاديمية Medinova",
      description:
        "دورات برمجة وتطوير ألعاب مباشرة عبر الإنترنت من سن 7 سنوات: سكراتش، بايثون، روبلوكس، Unity وتطوير الويب والتصميم — للمتعلمين في جميع أنحاء العالم.",
    },
  },
  "/agency": {
    en: {
      title: "B2B Growth Agency — Websites, Ads & AI Automation",
      description:
        "High-converting websites, performance ads and AI WhatsApp automation for B2B brands — a full-funnel growth agency working with clients worldwide.",
    },
    fr: {
      title: "Agence de croissance B2B — Sites web, publicité & IA",
      description:
        "Sites web à forte conversion, publicité performante et automatisation WhatsApp par IA pour marques B2B — une agence full-funnel au service de clients du monde entier.",
    },
    ar: {
      title: "وكالة نمو B2B — مواقع ويب وإعلانات وأتمتة بالذكاء الاصطناعي",
      description:
        "منصات ويب عالية التحويل وإعلانات مدفوعة وأتمتة واتساب بالذكاء الاصطناعي لعلامات B2B — وكالة نمو متكاملة تخدم عملاء حول العالم.",
    },
  },
  "/game-development": {
    en: {
      title: "Unity Game Development Studio | Medinova Studio",
      description:
        "Custom Unity C# game development, AR/VR and WebGL experiences, and full-cycle mobile and PC game production for clients worldwide.",
    },
    fr: {
      title: "Studio de développement de jeux Unity | Medinova Studio",
      description:
        "Développement de jeux Unity C# sur mesure, expériences AR/VR et WebGL, production mobile et PC pour des clients dans le monde entier.",
    },
    ar: {
      title: "استوديو تطوير ألعاب Unity | Medinova Studio",
      description:
        "تطوير ألعاب Unity C# مخصصة، وتجارب AR/VR وWebGL، وإنتاج كامل لألعاب الجوال والحاسوب لعملاء حول العالم.",
    },
  },
  "/who-we-are": {
    en: {
      title: "About Medinova Studio — Game Dev & Coding Academy",
      description:
        "Meet the independent game development studio and online coding academy behind Unity C# games, AR/VR experiences, growth systems and live coding courses.",
    },
    fr: {
      title: "À propos de Medinova Studio — Jeux & académie de code",
      description:
        "Découvrez le studio de développement de jeux et l'académie de code en ligne derrière des jeux Unity C#, des expériences AR/VR et des cours de code en direct.",
    },
    ar: {
      title: "من نحن — Medinova Studio",
      description:
        "تعرّف على استوديو تطوير الألعاب وأكاديمية البرمجة عبر الإنترنت: ألعاب Unity C# وتجارب AR/VR وأنظمة نمو ودورات برمجة مباشرة.",
    },
  },
  "/privacy": {
    en: {
      title: "Privacy Policy | Medinova Studio",
      description:
        "How Medinova Studio collects, uses and protects personal data across its website, game studio, growth agency and academy services.",
    },
    fr: {
      title: "Politique de confidentialité | Medinova Studio",
      description:
        "Comment Medinova Studio collecte, utilise et protège vos données personnelles sur son site, son studio de jeux, son agence et son académie.",
    },
    ar: {
      title: "سياسة الخصوصية | Medinova Studio",
      description:
        "كيف يجمع استوديو Medinova بياناتك الشخصية ويستخدمها ويحميها عبر موقعه واستوديو الألعاب ووكالة النمو والأكاديمية.",
    },
  },
  "/terms": {
    en: {
      title: "Terms of Service | Medinova Studio",
      description:
        "Terms governing the use of Medinova Studio's website, game development services, growth agency and Medinova Academy.",
    },
    fr: {
      title: "Conditions d'utilisation | Medinova Studio",
      description:
        "Conditions régissant l'utilisation du site de Medinova Studio, de ses services de développement de jeux, de son agence et de Medinova Academy.",
    },
    ar: {
      title: "شروط الخدمة | Medinova Studio",
      description:
        "الشروط التي تحكم استخدام موقع Medinova Studio وخدمات تطوير الألعاب ووكالة النمو وأكاديمية Medinova.",
    },
  },
};

export function localizedPageMeta(
  lang: Lang,
  path: string
): PageMeta {
  return PAGE_META[path]?.[lang] ?? SITE_META[lang];
}

export function localizedSiteMeta(lang: Lang): PageMeta {
  return SITE_META[lang];
}

export function alternatesFor(lang: Lang, path: string) {
  const base = path === "/" ? "" : path;
  return {
    canonical: `/${lang}${base}`,
    languages: {
      en: `/en${base}`,
      fr: `/fr${base}`,
      ar: `/ar${base}`,
      "x-default": `/en${base}`,
    },
  };
}

export function buildPageMetadata(
  lang: Lang,
  path: string
): Metadata {
  const meta = localizedPageMeta(lang, path);
  const url = `${SITE}/${lang}${path === "/" ? "" : path}`;
  const alternates = alternatesFor(lang, path);
  return {
    metadataBase: new URL(SITE),
    title: { absolute: meta.title },
    description: meta.description,
    openGraph: {
      type: "website",
      locale: lang === "en" ? "en_US" : lang === "fr" ? "fr_FR" : "ar_MA",
      url,
      siteName: "Medinova Studio",
      title: meta.title,
      description: meta.description,
    },
    twitter: { card: "summary_large_image" },
    alternates,
  };
}
