import { describe, expect, it } from "vitest";
import {
  academyLeadWhatsAppUrl,
  academyWhatsAppUrl,
} from "@/lib/academy";
import { translations, LANGS } from "@/lib/i18n";
import { COURSE_SLUGS } from "@/lib/courses";
import {
  CADENCES,
  currencyFor,
  fill,
  formatPrice,
  formatSessionLength,
  INTENSITIES,
  LOCALE_CURRENCY,
  perSessionPrice,
  planKey,
  planPrice,
  PRICING,
  priceTable,
  sessionsPerMonth,
  termListCost,
  termMonthlyEquivalent,
  termSaving,
  termSessions,
} from "@/lib/pricing";

const decode = (url: string) => decodeURIComponent(url.split("?text=")[1]);

describe("pricing constants", () => {
  it("uses 60-minute sessions and 3-month prepaid blocks", () => {
    expect(PRICING.sessionMinutes).toBe(60);
    expect(PRICING.termMonths).toBe(3);
    expect(PRICING.weeksPerMonth).toBe(4);
  });

  it("locks the USD and MAD prices for both intensities and cadences", () => {
    expect(PRICING.usd).toEqual({
      one: { monthly: 79, term: 207 },
      two: { monthly: 119, term: 297 },
    });
    expect(PRICING.mad).toEqual({
      one: { monthly: 650, term: 1662 },
      two: { monthly: 983, term: 2487 },
    });
  });

  it("maps each locale to its currency", () => {
    expect(LOCALE_CURRENCY).toEqual({ en: "USD", fr: "USD", ar: "MAD" });
    expect(currencyFor("en")).toBe("USD");
    expect(currencyFor("fr")).toBe("USD");
    expect(currencyFor("ar")).toBe("MAD");
  });

  it("derives session counts from intensity", () => {
    expect(sessionsPerMonth("one")).toBe(4);
    expect(sessionsPerMonth("two")).toBe(8);
    expect(termSessions("one")).toBe(12);
    expect(termSessions("two")).toBe(24);
  });

  it("derives the advertised saving from monthly and term prices", () => {
    expect(termListCost("en", "one")).toBe(237);
    expect(termSaving("en", "one")).toBe(30);
    expect(termListCost("en", "two")).toBe(357);
    expect(termSaving("en", "two")).toBe(60);

    expect(termListCost("ar", "one")).toBe(1950);
    expect(termSaving("ar", "one")).toBe(288);
    expect(termListCost("ar", "two")).toBe(2949);
    expect(termSaving("ar", "two")).toBe(462);
  });

  it("never prices the term block above paying monthly", () => {
    for (const lang of LANGS) {
      for (const intensity of INTENSITIES) {
        expect(planPrice(lang, intensity, "term")).toBeLessThan(
          termListCost(lang, intensity)
        );
      }
    }
  });

  it("quotes the monthly equivalent of the prepaid block", () => {
    expect(termMonthlyEquivalent("en", "one")).toBe(69);
    expect(termMonthlyEquivalent("en", "two")).toBe(99);
    expect(termMonthlyEquivalent("ar", "one")).toBe(554);
    expect(termMonthlyEquivalent("ar", "two")).toBe(829);
  });

  it("quotes effective per-session prices to cents in USD and whole dirhams in MAD", () => {
    expect(perSessionPrice("en", "one", "monthly")).toBe(19.75);
    expect(perSessionPrice("en", "two", "monthly")).toBe(14.88);
    expect(perSessionPrice("en", "one", "term")).toBe(17.25);
    expect(perSessionPrice("en", "two", "term")).toBe(12.38);

    // Whole dirhams only — fractional dirhams read as false precision.
    expect(perSessionPrice("ar", "one", "monthly")).toBe(163);
    expect(perSessionPrice("ar", "two", "monthly")).toBe(123);
    expect(perSessionPrice("ar", "one", "term")).toBe(139);
    expect(perSessionPrice("ar", "two", "term")).toBe(104);
  });

  it("returns the locale price table and stable plan keys", () => {
    expect(priceTable("en")).toBe(PRICING.usd);
    expect(priceTable("ar")).toBe(PRICING.mad);
    expect(planKey("one", "monthly")).toBe("one-monthly");
    expect(planKey("two", "term")).toBe("two-term");
  });
});

describe("formatPrice", () => {
  it("uses USD for English and French", () => {
    expect(formatPrice(79, "en")).toBe("$79");
    expect(formatPrice(79, "fr")).toBe("$79");
  });

  it("uses the Arabic currency name with Western digits", () => {
    // Arabic-script Morocco writes Arabic text with 0-9, not Eastern
    // Arabic-Indian numerals, so the digits must not be transliterated.
    expect(formatPrice(650, "ar")).toBe("650 درهم");
  });

  it("keeps fractional amounts only when they are genuinely fractional", () => {
    expect(formatPrice(19.75, "en")).toBe("$19.75");
    expect(formatPrice(12.38, "fr")).toBe("$12.38");
  });
});

describe("formatSessionLength", () => {
  it("renders 60-minute sessions per locale convention", () => {
    expect(formatSessionLength("en")).toBe("1h");
    expect(formatSessionLength("fr")).toBe("1h");
    expect(formatSessionLength("ar")).toBe("1 ساعة");
  });
});

describe("fill", () => {
  it("substitutes known tokens and leaves unknown ones intact", () => {
    expect(fill("{a} and {b}", { a: "x" })).toBe("x and {b}");
  });
});

describe("whatsapp urls", () => {
  it("routes the generic academy link to the academy number", () => {
    const url = academyWhatsAppUrl("Hello");
    expect(url.startsWith("https://wa.me/212703702976?text=")).toBe(true);
    expect(decode(url)).toBe("Hello");
  });

  it("prefills the lead message with course, intensity and locale price", () => {
    for (const lang of LANGS) {
      for (const slug of COURSE_SLUGS) {
        const course = translations[lang].academy.courses.items[slug].name;
        for (const intensity of INTENSITIES) {
          for (const cadence of CADENCES) {
            const url = academyLeadWhatsAppUrl(lang, {
              name: "Samira Test",
              age: "9",
              course,
              intensity,
              cadence,
            });
            const message = decode(url);
            const { pricing } = translations[lang].academy;

            expect(url.startsWith("https://wa.me/212703702976?text=")).toBe(
              true
            );
            expect(message).toContain("Samira Test");
            expect(message).toContain("9");
            expect(message).toContain(course);
            expect(message).toContain(
              intensity === "two"
                ? pricing.intensityTwo
                : pricing.intensityOne
            );
            // The advertised price must match the pricing cards exactly.
            expect(message).toContain(
              formatPrice(planPrice(lang, intensity, cadence), lang)
            );
            expect(message).not.toContain("{");
          }
        }
      }
    }
  });
});

describe("pricing translations", () => {
  it("exposes all plan copy in every locale", () => {
    for (const lang of LANGS) {
      const { pricing, leadForm, whatsapp } = translations[lang].academy;
      expect(pricing.ctaMonthly).toBeTruthy();
      expect(pricing.ctaTerm).toBeTruthy();
      expect(pricing.billingNote).toBeTruthy();
      expect(pricing.contactNote).toContain("contact@medinovastudio.com");
      expect(pricing.includes.length).toBeGreaterThan(0);
      expect(pricing.intensityOne).toBeTruthy();
      expect(pricing.intensityTwo).toBeTruthy();
      expect(pricing.sessionsPerMonth).toBeTruthy();
      expect(pricing.sessionsTerm).toBeTruthy();
      expect(leadForm.whatsappMessage).toBeTruthy();
      expect(whatsapp.message).toBeTruthy();
    }
  });

  it("contains no free-trial promises anywhere in the academy funnel", () => {
    const trialPattern =
      /free trial|trial class|trial lesson|essai gratuit|cours d'essai|séance d'essai|حصة تجريبية|تجريبية مجانية/i;

    for (const lang of LANGS) {
      const academy = translations[lang].academy;
      const texts = [
        academy.hero.badge,
        academy.hero.headline,
        academy.hero.subheadline,
        academy.pricing.title,
        academy.pricing.subtitle,
        academy.pricing.billingNote,
        academy.pricing.contactNote,
        ...academy.pricing.includes,
        academy.leadForm.subtitle,
        academy.leadForm.note,
        academy.leadForm.whatsappMessage,
        academy.whatsapp.message,
        ...academy.faq.items.flatMap((item) => [item.q, item.a]),
      ];
      expect(texts.join(" ")).not.toMatch(trialPattern);
    }
  });

  it("uses no Eastern Arabic-Indic digits, which Morocco does not write", () => {
    for (const lang of LANGS) {
      const { pricing } = translations[lang].academy;
      const text = [
        pricing.title,
        pricing.subtitle,
        pricing.saveBadge,
        pricing.sessionsPerMonth,
        pricing.sessionsTerm,
        ...pricing.includes,
        ...translations[lang].academy.faq.items.flatMap((item) => [
          item.q,
          item.a,
        ]),
      ].join(" ");

      expect(text).not.toMatch(/[٠-٩]/u);
    }
  });

  it("leaves no unfilled template token in any locale", () => {
    for (const lang of LANGS) {
      const { pricing } = translations[lang].academy;
      const templates = [
        pricing.title,
        pricing.subtitle,
        pricing.saveBadge,
        pricing.monthlyEquivalent,
        pricing.sessionsPerMonth,
        pricing.sessionsTerm,
        ...pricing.includes,
      ];

      for (const template of templates) {
        expect(template).not.toContain("undefined");
      }
    }
  });

  it("states all four prices in every locale's pricing FAQ", () => {
    for (const lang of LANGS) {
      const pricingFaq = translations[lang].academy.faq.items.find((item) =>
        item.q.toLowerCase().includes(
          lang === "fr"
            ? "combien coûtent"
            : lang === "ar"
              ? "كم تكلف"
              : "how much"
        )
      );

      expect(pricingFaq).toBeDefined();
      for (const intensity of INTENSITIES) {
        for (const cadence of CADENCES) {
          expect(pricingFaq?.a).toContain(
            formatPrice(planPrice(lang, intensity, cadence), lang)
          );
        }
      }
    }
  });
});

describe("course catalog coverage", () => {
  it("describes every slug in every locale so cards cannot mismatch", () => {
    for (const lang of LANGS) {
      const items = translations[lang].academy.courses.items;
      expect(Object.keys(items).sort()).toEqual([...COURSE_SLUGS].sort());
    }
  });
});
