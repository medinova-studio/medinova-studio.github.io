import type { Lang } from "@/lib/i18n";

/**
 * Single source of truth for academy pricing.
 *
 * Prices are identical across all seven courses, so they live here rather than
 * being duplicated into `lib/courses.ts` or into 21 translation entries. Every
 * figure below is computed rather than hand-typed into UI copy, so changing a
 * price keeps the session count and per-session claims consistent automatically.
 *
 * Two axes:
 * - Intensity: 1 or 2 live 60-minute sessions per week, always for the same course.
 * - Cadence: billed monthly (ongoing, until the learner masters the skill) or
 *   prepaid 3 months at a discount — a billing block, not a course length.
 *
 * Currency follows the locale: English and French are priced in USD, Arabic in
 * Moroccan dirhams (MAD).
 */

export type Intensity = "one" | "two";
export type Cadence = "monthly" | "term";
export type Currency = "USD" | "MAD";

export const PRICING = {
  /** Length of one live session, in minutes. */
  sessionMinutes: 60,
  /** Length of the discounted prepaid billing block, in months. */
  termMonths: 3,
  /** Approximate weeks per month used to derive session counts. */
  weeksPerMonth: 4,
  usd: {
    one: { monthly: 79, term: 207 },
    two: { monthly: 119, term: 297 },
  },
  mad: {
    one: { monthly: 650, term: 1662 },
    two: { monthly: 983, term: 2487 },
  },
} as const;

export const LOCALE_CURRENCY: Record<Lang, Currency> = {
  en: "USD",
  fr: "USD",
  ar: "MAD",
};

export const INTENSITIES: Intensity[] = ["one", "two"];
export const CADENCES: Cadence[] = ["monthly", "term"];

export const SESSIONS_PER_WEEK: Record<Intensity, number> = {
  one: 1,
  two: 2,
};

/** Live sessions per month for an intensity (4 or 8). */
export function sessionsPerMonth(intensity: Intensity): number {
  return SESSIONS_PER_WEEK[intensity] * PRICING.weeksPerMonth;
}

/** Live sessions in a 3-month prepaid block (12 or 24). */
export function termSessions(intensity: Intensity): number {
  return sessionsPerMonth(intensity) * PRICING.termMonths;
}

export function currencyFor(lang: Lang): Currency {
  return LOCALE_CURRENCY[lang];
}

type PriceTable = Record<Intensity, Record<Cadence, number>>;

/** Price table for the locale's currency. */
export function priceTable(lang: Lang): PriceTable {
  return LOCALE_CURRENCY[lang] === "USD" ? PRICING.usd : PRICING.mad;
}

/** Price charged for one intensity + cadence in the locale's currency. */
export function planPrice(
  lang: Lang,
  intensity: Intensity,
  cadence: Cadence
): number {
  return priceTable(lang)[intensity][cadence];
}

/** What the 3-month block would cost if billed monthly. */
export function termListCost(lang: Lang, intensity: Intensity): number {
  return planPrice(lang, intensity, "monthly") * PRICING.termMonths;
}

/** Amount saved by prepaying 3 months. */
export function termSaving(lang: Lang, intensity: Intensity): number {
  return termListCost(lang, intensity) - planPrice(lang, intensity, "term");
}

/** The 3-month total expressed as an equivalent monthly price. */
export function termMonthlyEquivalent(lang: Lang, intensity: Intensity): number {
  return planPrice(lang, intensity, "term") / PRICING.termMonths;
}

/**
 * Effective price of one session.
 *
 * USD is quoted to cents; MAD is rounded to whole dirhams because fractional
 * dirhams read as false precision on a pricing page.
 */
export function perSessionPrice(
  lang: Lang,
  intensity: Intensity,
  cadence: Cadence
): number {
  const sessions =
    cadence === "term" ? termSessions(intensity) : sessionsPerMonth(intensity);
  const raw = planPrice(lang, intensity, cadence) / sessions;
  return LOCALE_CURRENCY[lang] === "USD"
    ? Math.round(raw * 100) / 100
    : Math.round(raw);
}

/** Stable id for a pricing option, used in analytics and lead messages. */
export function planKey(intensity: Intensity, cadence: Cadence): string {
  return `${intensity}-${cadence}`;
}

/**
 * Formats a price in the locale's currency.
 *
 * English and French display USD (`$79`, `$19.75`); Arabic displays the local
 * short form (`650 درهم`).
 *
 * Digits stay Western in every locale. Arabic-script Morocco writes Arabic text
 * with `0-9`, not the Eastern Arabic-Indic numerals used in Egypt and the Gulf,
 * and French/English lessons make Western digits the clearer choice anyway.
 */
export function formatPrice(amount: number, lang: Lang): string {
  const value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
  if (currencyFor(lang) === "USD") return `$${value}`;
  return `${value} درهم`;
}

/**
 * Formats a session length for the current 60-minute session.
 *
 * `1h` (en/fr) or `1 ساعة` (ar). Longer sessions keep the previous `1:30` /
 * `1h30` convention.
 */
export function formatSessionLength(lang: Lang): string {
  const hours = Math.floor(PRICING.sessionMinutes / 60);
  const minutes = PRICING.sessionMinutes % 60;
  if (minutes === 0) {
    if (lang === "ar") return `${hours} ساعة`;
    return `${hours}h`;
  }
  const mm = String(minutes).padStart(2, "0");
  return `${hours}${lang === "fr" ? "h" : ":"}${mm}`;
}

/**
 * Substitutes `{placeholder}` tokens in a translated template.
 *
 * Kept in one place so every locale can use the same token names and the call
 * sites stay readable.
 */
export function fill(
  template: string,
  values: Record<string, string | number>
): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match
  );
}
