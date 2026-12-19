import { BLOG_POSTS } from "@/lib/blog";
import { COURSE_SLUGS } from "@/lib/courses";
import { translations } from "@/lib/i18n";
import {
  PRICING,
  planPrice,
  sessionsPerMonth,
  termMonthlyEquivalent,
  termSaving,
  termSessions,
  type Intensity,
} from "@/lib/pricing";

const SITE_URL = "https://www.medinovastudio.com";

function usd(amount: number): string {
  return `$${Number.isInteger(amount) ? amount.toLocaleString("en-US") : amount.toFixed(2)}`;
}

function mad(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")} MAD`;
}

/**
 * Formats the four plans for one market. Figures come from `lib/pricing.ts` so
 * the machine-readable summary can never drift from the pricing page.
 */
function planBlock(
  lang: "en" | "ar",
  format: (amount: number) => string
): string[] {
  const intensityLabels: Record<Intensity, string> = {
    one: "1 live session per week",
    two: "2 live sessions per week",
  };
  return (["one", "two"] as const).map((intensity) => {
    const monthly = planPrice(lang, intensity, "monthly");
    const term = planPrice(lang, intensity, "term");
    const saving = termSaving(lang, intensity);
    const monthlyEquiv = Math.round(termMonthlyEquivalent(lang, intensity));
    return `- **${intensityLabels[intensity]}**: ${format(monthly)}/month (${sessionsPerMonth(intensity)} sessions) or ${format(term)} per 3 months (${termSessions(intensity)} sessions, save ${format(saving)}; about ${format(monthlyEquiv)}/month).`;
  });
}

export function llmsTxt(): string {
  const t = translations.en;
  const academy = t.academy;
  const educationPosts = BLOG_POSTS.en.filter(
    (post) => !post.slug.startsWith("gta-6-")
  );
  const gamingPosts = BLOG_POSTS.en.filter((post) =>
    post.slug.startsWith("gta-6-")
  );

  const courseLines = COURSE_SLUGS.map((slug) => {
    const course = academy.courses.items[slug];
    return `- **${course.name}** (ages ${course.age}): ${course.desc} ${SITE_URL}/en/academy/courses/${slug}`;
  });

  const educationLines = educationPosts.map(
    (post) => `- ${post.title} ${SITE_URL}/en/blog/${post.slug}`
  );

  const gamingLines = gamingPosts.map(
    (post) => `- ${post.title} ${SITE_URL}/en/blog/${post.slug}`
  );

  const usdPlans = planBlock("en", usd);
  const madPlans = planBlock("ar", mad);

  return `# Medinova Studio

> Medinova Studio is an independent game development studio and live online coding academy headquartered in Kenitra, Morocco, working with clients and learners worldwide. Founded in 2026, the studio ships custom Unity C# games, AR/VR & WebGL experiences, B2B growth systems, and Medinova Academy live online coding and game development courses for learners aged 7+.

## About

- **Name:** Medinova Studio
- **Legal name:** Medinova Studio
- **Divisions:** Medinova Studio (game development & interactive tech), Medinova Growth (B2B growth agency), Medinova Academy (online coding education)
- **Founded:** 2026
- **Headquarters:** Kenitra, Morocco — services and classes are delivered worldwide
- **Serves:** learners and clients worldwide
- **Email:** contact@medinovastudio.com
- **Phone / WhatsApp:** +212703702976
- **Founder:** Mounir Abbotti — founder, lead systems engineer and lead instructor
- **Languages:** English, French, Arabic (site and academy)

## Key pages

- Home: ${SITE_URL}/en
- Medinova Academy (live online coding courses for kids & teens): ${SITE_URL}/en/academy
- Growth agency: ${SITE_URL}/en/agency
- Game development services: ${SITE_URL}/en/game-development
- Who we are: ${SITE_URL}/en/who-we-are
- Blog (guides for parents & learners): ${SITE_URL}/en/blog
- Privacy policy: ${SITE_URL}/en/privacy
- Terms of service: ${SITE_URL}/en/terms

The site is available in English, French and Arabic. Every page has a localized version under a language prefix: \`/en\`, \`/fr\`, \`/ar\`. For example, the Scratch course page is at ${SITE_URL}/en/academy/courses/scratch (French: /fr/academy/courses/scratch, Arabic: /ar/academy/courses/scratch).

## Medinova Academy

Medinova Academy provides live, instructor-led, project-based online classes for learners aged 7+ worldwide. Classes are taught in small groups in English, French or Arabic by Mounir Abbotti, founder of Medinova Studio.

### Courses

${courseLines.join("\n")}

### How classes work

- Live online sessions of ${PRICING.sessionMinutes} minutes each.
- Choose **1 or 2 sessions per week** for the same course.
- **Billing:** monthly (ongoing until the learner masters the skill) or prepaid ${PRICING.termMonths} months at a discount. There is no fixed course end date.
- Session counts: 1x/week = ${sessionsPerMonth("one")} sessions/month and ${termSessions("one")} sessions per 3 months; 2x/week = ${sessionsPerMonth("two")} sessions/month and ${termSessions("two")} sessions per 3 months.
- Learners receive a Certificate of Completion and build a portfolio of real projects.
- Pricing is the same for all seven courses.

### Pricing — English & French site (USD)

${usdPlans.join("\n")}

### Pricing — Arabic site (MAD)

${madPlans.join("\n")}

### Enrollment

- Choose a course and plan on ${SITE_URL}/en/academy and complete the enrollment form, which opens WhatsApp with the request pre-filled.
- Secondary contact: contact@medinovastudio.com.
- Enrollment is arranged directly with Medinova Academy; there is no online payment or stored payment data on the website.

## Blog

Practical guides for parents and learners on kids' coding, game development and digital skills:

${educationLines.join("\n")}

Gaming news and GTA 6 coverage:

${gamingLines.join("\n")}

## Studio services & games

- **Game development:** custom Unity C# games, mobile (iOS/Android) and PC games, WebGL portals, AR/VR simulations, serious games and educational simulations.
- **B2B growth agency (Medinova Growth):** high-converting web platforms, AI and autonomous acquisition systems, paid media and performance marketing, growth retainers.
- **Studio service pricing:** prototype packages from 8,000 MAD HT; full production from 25,000 MAD HT.
- **Published App Store games:** Pharaoh's Guardian: Mummies; Sniper Elimination Challenge; Chameleon Outbreak: Camo Hunt; Blitz Combat Race.
- **Roblox:** creator of Zombies WarZone with over 1,000,000 games played worldwide.
- **Events:** exhibited at Morocco Gaming Expo (Booth C38).

## Contact

- Email: contact@medinovastudio.com
- Phone / WhatsApp: +212703702976
- LinkedIn: https://www.linkedin.com/company/medinova-studio/
- Founder LinkedIn: https://www.linkedin.com/in/mouunirdev/
- X: https://x.com/medinovastudio
- YouTube: https://www.youtube.com/@MedinovaStudio
- GitHub: https://github.com/medinova-studio
- Instagram: https://www.instagram.com/medinova.academy/
- Itch.io: https://medinova.itch.io/
`;
}
