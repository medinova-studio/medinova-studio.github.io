import { translations, type Lang } from "@/lib/i18n";
import {
  fill,
  formatPrice,
  planPrice,
  type Cadence,
  type Intensity,
} from "@/lib/pricing";

export const ACADEMY_WHATSAPP_NUMBER = "212703702976";

/** Public contact address shown across the academy funnel. */
export const ACADEMY_EMAIL = "contact@medinovastudio.com";

/**
 * Kept for callers that only need a generic "tell me more" link, such as the
 * floating WhatsApp widget. Anywhere the visitor has expressed intent — pricing
 * options or the enrollment form — prefer `academyLeadWhatsAppUrl` so the
 * message arrives pre-filled with the chosen course, intensity and billing.
 */
export const ACADEMY_WHATSAPP_MESSAGE =
  "Bonjour Medinova Academy 👋 Je souhaite en savoir plus sur les cours.";

export const academyWhatsAppUrl = (
  message: string = ACADEMY_WHATSAPP_MESSAGE
) =>
  `https://wa.me/${ACADEMY_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    message
  )}`;

export const academyMailtoUrl = `mailto:${ACADEMY_EMAIL}`;

export type AcademyLead = {
  name: string;
  age: string;
  /** Localized course name chosen on the index or fixed on a course page. */
  course: string;
  intensity: Intensity;
  cadence: Cadence;
};

/**
 * Builds the parent enrollment message from the lead form fields. The price is
 * interpolated from `PRICING` for the locale's currency rather than written into
 * the template, so a price change on the cards can never drift out of sync with
 * the enquiry the form produces. The website never stores or submits the
 * details; they only appear in the WhatsApp draft.
 */
export function academyLeadWhatsAppUrl(lang: Lang, lead: AcademyLead): string {
  const { pricing, leadForm } = translations[lang].academy;
  const amount = formatPrice(
    planPrice(lang, lead.intensity, lead.cadence),
    lang
  );
  const price =
    lead.cadence === "term"
      ? `${amount} ${pricing.termTotal}`
      : `${amount}${pricing.perMonth}`;

  const message = fill(leadForm.whatsappMessage, {
    name: lead.name.trim(),
    age: lead.age,
    course: lead.course,
    intensity:
      lead.intensity === "two" ? pricing.intensityTwo : pricing.intensityOne,
    price,
  });
  return academyWhatsAppUrl(message);
}
