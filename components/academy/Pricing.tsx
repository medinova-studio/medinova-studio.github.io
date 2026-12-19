"use client";

import { Check } from "lucide-react";
import { useLang } from "@/lib/LanguageContext";
import { trackInitiateCheckout } from "@/lib/analytics";
import {
  CADENCES,
  currencyFor,
  fill,
  formatPrice,
  formatSessionLength,
  INTENSITIES,
  perSessionPrice,
  planKey,
  planPrice,
  sessionsPerMonth,
  termListCost,
  termMonthlyEquivalent,
  termSaving,
  termSessions,
  type Cadence,
  type Intensity,
} from "@/lib/pricing";
import { useAcademyEnroll } from "@/components/academy/AcademyEnrollContext";

/**
 * Optional `courseName` scopes analytics to the course being viewed. Pricing is
 * identical for every course; on the academy index it is omitted.
 */
export default function Pricing({ courseName }: { courseName?: string }) {
  const { t, lang } = useLang();
  const { pricing } = t.academy;
  const { select } = useAcademyEnroll();

  const length = formatSessionLength(lang);
  const maxSaving = formatPrice(termSaving(lang, "two"), lang);

  const intensityMeta: Record<
    Intensity,
    { label: string; note: string; featured: boolean }
  > = {
    one: {
      label: pricing.intensityOne,
      note: pricing.intensityOneNote,
      featured: false,
    },
    two: {
      label: pricing.intensityTwo,
      note: pricing.intensityTwoNote,
      featured: true,
    },
  };

  /**
   * Reports plan intent to the Meta pixel and GA4. Fires when the visitor picks
   * an intensity + cadence, since that is the commitment to a specific plan.
   */
  function trackCheckout(intensity: Intensity, cadence: Cadence) {
    const sessions =
      cadence === "term" ? termSessions(intensity) : sessionsPerMonth(intensity);
    trackInitiateCheckout({
      contentName: courseName ?? "Medinova Academy",
      contentId: planKey(intensity, cadence),
      value: planPrice(lang, intensity, cadence),
      numItems: sessions,
      currency: currencyFor(lang),
    });
  }

  return (
    <section
      id="pricing"
      className="relative scroll-mt-28 py-16 sm:py-20 border-t border-hairline"
    >
      <div className="pointer-events-none absolute top-1/3 start-0 h-[320px] w-[320px] rounded-full bg-primary/[0.06] blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-soft border border-primary/20 eyebrow text-primary mb-5">
            {pricing.badge}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-ink tracking-tight text-balance max-w-3xl mx-auto">
            {fill(pricing.title, { length })}
          </h2>
          <p className="text-sm sm:text-base text-ink-subtle max-w-2xl mx-auto mt-4 leading-relaxed">
            {fill(pricing.subtitle, { saving: maxSaving })}
          </p>
          <p className="mt-5 mx-auto max-w-3xl rounded-xl border border-primary/20 bg-primary-soft px-5 py-4 text-sm leading-relaxed text-ink-muted">
            {pricing.billingNote}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {INTENSITIES.map((intensity) => {
            const meta = intensityMeta[intensity];
            return (
              <article
                key={intensity}
                className={`rounded-xl border border-hairline border-t-[3px] bg-surface-1 shadow-[0_12px_32px_rgba(20,21,26,0.06)] ${
                  meta.featured ? "border-t-accent" : "border-t-primary"
                }`}
              >
                <div className="h-full flex flex-col rounded-b-xl p-6 sm:p-8">
                  <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-display text-xl font-semibold text-ink tracking-tight">
                      {meta.label}
                    </h3>
                    {meta.featured && (
                      <span className="shrink-0 rounded-full px-3 py-1 text-[10px] font-bold tracking-wide uppercase bg-accent-soft text-accent-ink border border-accent/40">
                        {pricing.featured}
                      </span>
                    )}
                  </div>
                  <p className="mb-5 text-sm text-ink-subtle leading-relaxed">
                    {meta.note}
                  </p>

                  <div className="mb-5 flex items-center justify-between gap-3 rounded-lg border border-hairline bg-canvas/40 px-4 py-3">
                    <span className="text-xs font-medium uppercase tracking-wide text-ink-subtle">
                      {pricing.sessionLengthLabel}
                    </span>
                    <span className="text-sm font-semibold text-ink">
                      {length}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col gap-4">
                    {CADENCES.map((cadence) => {
                      const isTerm = cadence === "term";
                      const total = formatPrice(
                        planPrice(lang, intensity, cadence),
                        lang
                      );
                      const saving = formatPrice(
                        termSaving(lang, intensity),
                        lang
                      );
                      const sessions = fill(
                        isTerm ? pricing.sessionsTerm : pricing.sessionsPerMonth,
                        {
                          count: isTerm
                            ? termSessions(intensity)
                            : sessionsPerMonth(intensity),
                          length,
                        }
                      );
                      const perSession = formatPrice(
                        perSessionPrice(lang, intensity, cadence),
                        lang
                      );

                      return (
                        <div
                          key={cadence}
                          className={`flex flex-1 flex-col rounded-xl border p-4 sm:p-5 ${
                            isTerm
                              ? "border-primary/30 bg-primary-soft/60"
                              : "border-hairline bg-canvas/40"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
                              {isTerm ? pricing.termLabel : pricing.monthlyLabel}
                            </span>
                            {isTerm && (
                              <span className="rounded-full bg-success/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-success border border-success/25">
                                {fill(pricing.saveBadge, { saving })}
                              </span>
                            )}
                          </div>

                          <div className="mt-3">
                            <span className="flex items-baseline gap-1.5">
                              <span className="font-display text-3xl sm:text-4xl font-bold text-primary tracking-tight">
                                {total}
                              </span>
                              <span className="text-sm text-ink-subtle">
                                {isTerm ? pricing.termTotal : pricing.perMonth}
                              </span>
                            </span>
                            {isTerm && (
                              <p className="mt-1.5 text-xs text-ink-subtle">
                                {fill(pricing.monthlyEquivalent, {
                                  price: formatPrice(
                                    termMonthlyEquivalent(lang, intensity),
                                    lang
                                  ),
                                })}{" "}
                                <span className="text-ink-tertiary line-through">
                                  {formatPrice(termListCost(lang, intensity), lang)}
                                </span>
                              </p>
                            )}
                          </div>

                          <p className="mt-3 text-sm font-medium text-ink-muted">
                            {sessions}
                          </p>
                          <p className="mt-1 text-xs text-ink-subtle">
                            {pricing.perSessionLabel}:{" "}
                            <span className="font-semibold text-ink">
                              {perSession}
                            </span>
                          </p>

                          <a
                            href="#cta"
                            onClick={() => {
                              select(intensity, cadence);
                              trackCheckout(intensity, cadence);
                            }}
                            className={`mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md px-5 py-3 text-sm font-semibold transition-colors ${
                              meta.featured
                                ? "bg-primary text-white shadow-[0_4px_14px_rgba(36,85,230,0.28)] hover:bg-primary-hover"
                                : "bg-surface-1 border border-hairline-strong text-ink hover:bg-surface-2"
                            }`}
                          >
                            {isTerm ? pricing.ctaTerm : pricing.ctaMonthly}
                          </a>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-2xl border border-hairline bg-surface-1 p-6 sm:p-8">
          <h3 className="font-display text-lg font-semibold text-ink">
            {pricing.includesTitle}
          </h3>
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-8 gap-y-3">
            {pricing.includes.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-ink-muted leading-snug"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                {fill(item, { length })}
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-hairline pt-5 text-sm text-ink-subtle">
            {pricing.contactNote}
          </p>
        </div>
      </div>
    </section>
  );
}
