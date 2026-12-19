"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";
import WhatsAppIcon from "@/components/WhatsAppIcon";
import { useLang } from "@/lib/LanguageContext";
import {
  ACADEMY_EMAIL,
  academyLeadWhatsAppUrl,
  academyMailtoUrl,
} from "@/lib/academy";
import { trackEvent, trackLeadOnce } from "@/lib/analytics";
import {
  currencyFor,
  fill,
  formatPrice,
  planKey,
  planPrice,
  termSaving,
} from "@/lib/pricing";
import { COURSE_SLUGS, type CourseSlug } from "@/lib/courses";
import { useAcademyEnroll } from "@/components/academy/AcademyEnrollContext";

/**
 * Enrollment lead form. Collects the parent name, child age, course (picked on
 * the academy index, fixed on a course page), sessions per week and billing
 * option, then opens WhatsApp with the request pre-filled. Nothing is stored or
 * submitted to a server.
 */
export default function FinalCta({ courseSlug }: { courseSlug?: CourseSlug }) {
  const { t, lang } = useLang();
  const { leadForm, pricing, courses } = t.academy;
  const { intensity, cadence, select } = useAcademyEnroll();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState<CourseSlug | "">("");
  const [error, setError] = useState("");

  const selectedCourse = courseSlug ?? (course || undefined);
  const monthlyPrice = formatPrice(planPrice(lang, intensity, "monthly"), lang);
  const termPrice = formatPrice(planPrice(lang, intensity, "term"), lang);
  const saving = formatPrice(termSaving(lang, intensity), lang);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    const numericAge = Number(age);

    if (!trimmedName) {
      setError(leadForm.requiredName);
      return;
    }
    if (!Number.isInteger(numericAge) || numericAge < 1 || numericAge > 99) {
      setError(leadForm.invalidAge);
      return;
    }
    if (!selectedCourse) {
      setError(leadForm.requiredCourse);
      return;
    }

    const courseName = courses.items[selectedCourse].name;
    const source = courseSlug
      ? `academy-course-${courseSlug}`
      : "academy-enrollment";

    trackEvent("whatsapp_click", {
      source,
      course: selectedCourse,
      plan: planKey(intensity, cadence),
    });
    trackLeadOnce({
      source,
      course: selectedCourse,
      plan: planKey(intensity, cadence),
      value: planPrice(lang, intensity, cadence),
      currency: currencyFor(lang),
    });
    window.location.assign(
      academyLeadWhatsAppUrl(lang, {
        name: trimmedName,
        age: String(numericAge),
        course: courseName,
        intensity,
        cadence,
      })
    );
  }

  return (
    <section
      id="cta"
      className="relative scroll-mt-28 border-t border-hairline py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="grid overflow-hidden rounded-2xl border border-hairline border-t-[3px] border-t-primary bg-surface-1 shadow-[0_12px_32px_rgba(20,21,26,0.06)] lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col justify-center bg-primary-soft p-7 sm:p-10 lg:p-12">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-surface-1 px-3 py-1.5 eyebrow text-primary">
              {leadForm.badge}
            </span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {leadForm.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-subtle">
              {leadForm.subtitle}
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium text-ink-muted">
              <Mail className="h-4 w-4 shrink-0 text-primary" />
              <span>
                {leadForm.emailPrefix}{" "}
                <a
                  href={academyMailtoUrl}
                  className="font-semibold text-primary underline underline-offset-2 hover:text-primary-hover"
                >
                  {ACADEMY_EMAIL}
                </a>
              </span>
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col justify-center gap-5 p-7 sm:p-10 lg:p-12"
          >
            <div>
              <label
                htmlFor="academy-parent-name"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                {leadForm.parentName}
              </label>
              <input
                id="academy-parent-name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  setError("");
                }}
                placeholder={leadForm.parentNamePlaceholder}
                aria-invalid={Boolean(error && !name.trim())}
                className="form-input min-h-11 w-full rounded-md px-3 py-2.5 text-base text-ink"
              />
            </div>

            <div>
              <label
                htmlFor="academy-student-age"
                className="mb-1.5 block text-sm font-medium text-ink"
              >
                {leadForm.studentAge}
              </label>
              <input
                id="academy-student-age"
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                step={1}
                required
                value={age}
                onChange={(event) => {
                  setAge(event.target.value);
                  setError("");
                }}
                placeholder={leadForm.studentAgePlaceholder}
                className="form-input min-h-11 w-full rounded-md px-3 py-2.5 text-base text-ink"
              />
            </div>

            {courseSlug ? (
              <div>
                <span className="mb-1.5 block text-sm font-medium text-ink">
                  {leadForm.course}
                </span>
                <p className="flex min-h-11 items-center rounded-md border border-hairline bg-canvas/40 px-3 py-2.5 text-base font-medium text-ink">
                  {courses.items[courseSlug].name}
                </p>
              </div>
            ) : (
              <div>
                <label
                  htmlFor="academy-course"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  {leadForm.course}
                </label>
                <select
                  id="academy-course"
                  required
                  value={course}
                  onChange={(event) => {
                    setCourse(event.target.value as CourseSlug | "");
                    setError("");
                  }}
                  className="form-input min-h-11 w-full rounded-md px-3 py-2.5 text-base text-ink"
                >
                  <option value="">{leadForm.coursePlaceholder}</option>
                  {COURSE_SLUGS.map((slug) => (
                    <option key={slug} value={slug}>
                      {courses.items[slug].name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="academy-intensity"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  {leadForm.intensity}
                </label>
                <select
                  id="academy-intensity"
                  value={intensity}
                  onChange={(event) => {
                    select(
                      event.target.value as typeof intensity,
                      cadence
                    );
                    setError("");
                  }}
                  className="form-input min-h-11 w-full rounded-md px-3 py-2.5 text-base text-ink"
                >
                  <option value="one">{pricing.intensityOne}</option>
                  <option value="two">{pricing.intensityTwo}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="academy-cadence"
                  className="mb-1.5 block text-sm font-medium text-ink"
                >
                  {leadForm.cadence}
                </label>
                <select
                  id="academy-cadence"
                  value={cadence}
                  onChange={(event) => {
                    select(
                      intensity,
                      event.target.value as typeof cadence
                    );
                    setError("");
                  }}
                  className="form-input min-h-11 w-full rounded-md px-3 py-2.5 text-base text-ink"
                >
                  <option value="monthly">
                    {pricing.monthlyLabel} — {monthlyPrice}
                    {pricing.perMonth}
                  </option>
                  <option value="term">
                    {pricing.termLabel} — {termPrice} (
                    {fill(pricing.saveBadge, { saving })})
                  </option>
                </select>
              </div>
            </div>

            {error && (
              <p
                id="academy-lead-error"
                role="alert"
                className="text-sm text-danger"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md bg-whatsapp px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(20,21,26,0.18)] transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {leadForm.submit}
            </button>
            <p className="text-xs leading-relaxed text-ink-tertiary">
              {leadForm.note}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
