"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";
import {
  moroccanPhoneSchema,
  shopOrderSchema,
} from "@/lib/shopOrder";
import {
  getTihKawoooOfferSavingsDh,
  TIH_KAWOOO_PRODUCT,
} from "@/lib/products/tih-kawooo";
import { trackLead, trackPurchase } from "@/lib/analytics";
import styles from "./order-form.module.css";

type SuccessfulOrderDetails = {
  orderId: string;
  quantity: number;
  offerLabel: string;
  totalDh: number;
};

type OrderResult =
  | { kind: "success"; order: SuccessfulOrderDetails }
  | { kind: "error"; message: string }
  | null;

type OrderResponse = {
  success?: unknown;
  orderId?: unknown;
  error?: unknown;
};

type FormIconName = "person" | "phone" | "location";

function FormIcon({ name }: { name: FormIconName }) {
  return (
    <svg
      className={styles.fieldIcon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "person" && (
        <>
          <circle cx="12" cy="8" r="3.25" />
          <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
        </>
      )}
      {name === "phone" && (
        <path d="M7 3.75h10a1.5 1.5 0 0 1 1.5 1.5v13.5a1.5 1.5 0 0 1-1.5 1.5H7a1.5 1.5 0 0 1-1.5-1.5V5.25A1.5 1.5 0 0 1 7 3.75Z M10 17.5h4" />
      )}
      {name === "location" && (
        <>
          <path d="M19 10.1c0 5-7 10.1-7 10.1S5 15.1 5 10.1a7 7 0 1 1 14 0Z" />
          <circle cx="12" cy="10" r="2.2" />
        </>
      )}
    </svg>
  );
}

const ERROR_MESSAGES: Record<string, string> = {
  invalid_order_data: "تحقق من الاسم ورقم الهاتف والمدينة.",
  google_sheets_config_missing:
    "تعذر استقبال الطلب حاليًا. يرجى المحاولة لاحقًا.",
  sheet_headers_mismatch:
    "تعذر تسجيل الطلب بسبب إعدادات جدول الطلبات. يرجى المحاولة لاحقًا.",
  sheet_tab_not_found:
    "تعذر العثور على جدول الطلبات. يرجى المحاولة لاحقًا.",
  google_sheets_write_failed:
    "تعذر تسجيل الطلب الآن. يرجى المحاولة مرة أخرى بعد قليل.",
};

const OFFERS = TIH_KAWOOO_PRODUCT.offers;
const ORDER_COOLDOWN_MS = 30_000;
const ORDER_COOLDOWN_STORAGE_KEY = "tih-kawooo-order-cooldown-until";

function getActiveOrderCooldownUntil(value: string | null): number {
  const timestamp = Number(value);
  return value && Number.isSafeInteger(timestamp) && timestamp > Date.now()
    ? timestamp
    : 0;
}

export default function OrderForm() {
  const [quantity, setQuantity] = useState<number>(OFFERS[0].quantity);
  const [isBelowOrderForm, setIsBelowOrderForm] = useState(false);
  const [phone, setPhone] = useState("");
  const [phoneError, setPhoneError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [cooldownSecondsRemaining, setCooldownSecondsRemaining] = useState<
    number | null
  >(null);
  const [result, setResult] = useState<OrderResult>(null);
  const submittingRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const phoneInputRef = useRef<HTMLInputElement>(null);
  const orderFormRef = useRef<HTMLDivElement>(null);

  const selectedOffer =
    OFFERS.find((offer) => offer.quantity === quantity) ?? OFFERS[0];
  const selectedSavingsDh = getTihKawoooOfferSavingsDh(
    selectedOffer.quantity
  );
  const deliveryFeeDh = TIH_KAWOOO_PRODUCT.delivery.feeDh;
  const totalDh = selectedOffer.priceDh + deliveryFeeDh;

  useEffect(() => {
    const formElement = orderFormRef.current;
    if (!formElement) return;

    let scrollFrame = 0;
    const updateFormPosition = () => {
      setIsBelowOrderForm(formElement.getBoundingClientRect().bottom <= 0);
    };
    const observer = new IntersectionObserver(updateFormPosition);

    const updateAfterScroll = () => {
      if (scrollFrame) return;

      scrollFrame = window.requestAnimationFrame(() => {
        scrollFrame = 0;
        updateFormPosition();
      });
    };

    observer.observe(formElement);
    window.addEventListener("scroll", updateAfterScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateAfterScroll);
      if (scrollFrame) window.cancelAnimationFrame(scrollFrame);
    };
  }, []);

  useEffect(() => {
    const restoreCooldown = () => {
      try {
        const storedValue = window.localStorage.getItem(
          ORDER_COOLDOWN_STORAGE_KEY
        );
        const cooldownUntil = getActiveOrderCooldownUntil(storedValue);
        cooldownUntilRef.current = cooldownUntil;
        setCooldownSecondsRemaining(
          cooldownUntil
            ? Math.ceil((cooldownUntil - Date.now()) / 1000)
            : 0
        );

        if (storedValue && !cooldownUntil) {
          window.localStorage.removeItem(ORDER_COOLDOWN_STORAGE_KEY);
        }
      } catch (error) {
        console.error("Could not restore the browser order cooldown.", error);
        cooldownUntilRef.current = 0;
        setCooldownSecondsRemaining(0);
      }
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key !== ORDER_COOLDOWN_STORAGE_KEY && event.key !== null) {
        return;
      }

      const cooldownUntil = getActiveOrderCooldownUntil(event.newValue);
      cooldownUntilRef.current = cooldownUntil;
      setCooldownSecondsRemaining(
        cooldownUntil
          ? Math.ceil((cooldownUntil - Date.now()) / 1000)
          : 0
      );
    };

    const restoreFrame = window.requestAnimationFrame(restoreCooldown);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.cancelAnimationFrame(restoreFrame);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  useEffect(() => {
    if (!cooldownSecondsRemaining || result?.kind === "success") return;

    const intervalId = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((cooldownUntilRef.current - Date.now()) / 1000)
      );
      setCooldownSecondsRemaining(remaining);

      if (remaining === 0) {
        cooldownUntilRef.current = 0;
        try {
          window.localStorage.removeItem(ORDER_COOLDOWN_STORAGE_KEY);
        } catch (error) {
          console.error("Could not clear the expired browser order cooldown.", error);
        }
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [cooldownSecondsRemaining, result?.kind]);

  async function submitOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      submittingRef.current ||
      cooldownSecondsRemaining === null ||
      cooldownUntilRef.current > Date.now()
    ) {
      return;
    }

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const normalizedPhone = moroccanPhoneSchema.safeParse(phone);
    if (!normalizedPhone.success) {
      setPhoneError("دخل رقم مغربي صحيح، بحال 0612345678 أو ‎+212 6 12 34 56 78.");
      phoneInputRef.current?.focus();
      return;
    }

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: normalizedPhone.data,
      city: String(formData.get("city") ?? ""),
      quantity,
    };
    const parsedOrder = shopOrderSchema.safeParse(payload);
    if (!parsedOrder.success) {
      setResult({
        kind: "error",
        message: "تحقق من المعلومات المطلوبة وحاول مرة أخرى.",
      });
      return;
    }
    const submittedOffer = OFFERS.find(
      (offer) => offer.quantity === parsedOrder.data.quantity
    );
    if (!submittedOffer) {
      setResult({
        kind: "error",
        message: "العرض المختار غير متاح. اختار عرضًا آخر وحاول مرة أخرى.",
      });
      return;
    }

    submittingRef.current = true;
    setSubmitting(true);
    setPhoneError(null);
    setResult(null);

    const orderValueDh = submittedOffer.priceDh + deliveryFeeDh;
    const analyticsParams = {
      content_name: TIH_KAWOOO_PRODUCT.name,
      content_category: TIH_KAWOOO_PRODUCT.category,
      content_ids: [TIH_KAWOOO_PRODUCT.sku],
      content_type: "product",
      num_items: parsedOrder.data.quantity,
      value: orderValueDh,
      currency: TIH_KAWOOO_PRODUCT.currency.code,
    };
    trackLead(analyticsParams);

    try {
      const response = await fetch("/api/shop/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(parsedOrder.data),
      });
      const body = (await response.json()) as OrderResponse;

      if (
        !response.ok ||
        body.success !== true ||
        typeof body.orderId !== "string"
      ) {
        const errorCode =
          typeof body.error === "string" ? body.error : "order_submission_failed";
        setResult({
          kind: "error",
          message:
            ERROR_MESSAGES[errorCode] ??
            "ما قدرناش نسجلو الطلب. تحقق من الاتصال وحاول مرة أخرى.",
        });
        return;
      }

      trackPurchase({
        transactionId: body.orderId,
        contentName: TIH_KAWOOO_PRODUCT.name,
        contentId: TIH_KAWOOO_PRODUCT.sku,
        value: orderValueDh,
        numItems: parsedOrder.data.quantity,
      });

      const cooldownUntil = Date.now() + ORDER_COOLDOWN_MS;
      cooldownUntilRef.current = cooldownUntil;
      setCooldownSecondsRemaining(
        Math.ceil((cooldownUntil - Date.now()) / 1000)
      );
      try {
        window.localStorage.setItem(
          ORDER_COOLDOWN_STORAGE_KEY,
          String(cooldownUntil)
        );
      } catch (error) {
        console.error("Could not save the browser order cooldown.", error);
      }

      setResult({
        kind: "success",
        order: {
          orderId: body.orderId,
          quantity: parsedOrder.data.quantity,
          offerLabel: submittedOffer.label,
          totalDh: orderValueDh,
        },
      });
    } catch {
      setResult({
        kind: "error",
        message: "تعذر الاتصال بخادم الطلبات. تحقق من الإنترنت وحاول مرة أخرى.",
      });
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <section
      className={`${styles.section} ${result?.kind === "success" ? styles.successSection : ""}`}
      aria-labelledby="order-form-title"
    >
      <div
        className={`${styles.card} ${result?.kind === "success" ? styles.successCard : ""}`}
        id="order-form"
        ref={orderFormRef}
      >
        {result?.kind === "success" ? (
          <div className={styles.successView} role="status" aria-live="polite">
            <div className={styles.successConfetti} aria-hidden="true" />
            <div className={styles.successIcon} aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="2.5" />
                <path
                  d="m14.5 24.5 6.2 6.2 13-14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className={styles.successTitle} id="order-form-title">
              شكراً على ثقتك! 🎉
            </h1>
            <p className={styles.successLead}>
              توصلنا بمعلومات طلبك بنجاح
            </p>

            <ol className={styles.successSteps}>
              <li>
                <span aria-hidden="true">✅</span>
                <span>تم إرسال معلوماتك بنجاح.</span>
              </li>
              <li>
                <span aria-hidden="true">📞</span>
                <span>غادي نتاصلو بيك قريباً لتأكيد الطلب.</span>
              </li>
              <li>
                <span aria-hidden="true">🚚</span>
                <span>من بعد التأكيد، نوجدو طلبك للتوصيل.</span>
              </li>
            </ol>

            <aside className={styles.phoneReminder}>
              <h2>📱 خلي تلفونك قريب منك!</h2>
              <p>
                باش نأكدو معاك الطلب ونتافقو على تفاصيل التوصيل.
              </p>
            </aside>

            <section
              className={styles.orderDetails}
              aria-labelledby="submitted-order-title"
            >
              <div className={styles.orderDetailsHeader}>
                <Image
                  className={styles.productThumbnail}
                  src={TIH_KAWOOO_PRODUCT.images.orderConfirmation}
                  alt={`صورة ${TIH_KAWOOO_PRODUCT.name}`}
                  width={1024}
                  height={1024}
                  sizes="56px"
                  loading="lazy"
                />
                <h2 id="submitted-order-title">تفاصيل الطلب</h2>
              </div>
              <dl className={styles.orderDetailsList}>
                <div>
                  <dt>رقم الطلب</dt>
                  <dd dir="ltr">
                    <bdi>{result.order.orderId}</bdi>
                  </dd>
                </div>
                <div>
                  <dt>المنتج</dt>
                  <dd>{TIH_KAWOOO_PRODUCT.name}</dd>
                </div>
                <div>
                  <dt>العرض</dt>
                  <dd>{result.order.offerLabel}</dd>
                </div>
                <div>
                  <dt>عدد الوحدات</dt>
                  <dd dir="ltr">
                    <bdi>{result.order.quantity}</bdi>
                  </dd>
                </div>
                <div className={styles.orderDetailsTotal}>
                  <dt>المجموع</dt>
                  <dd dir="ltr">
                    <bdi>
                      {result.order.totalDh} {TIH_KAWOOO_PRODUCT.currency.label}
                    </bdi>
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        ) : (
          <>
        <header className={styles.header}>
          <div className={styles.headerCopy}>
            <h1 className={styles.title} id="order-form-title">
              معلومات الطلب
            </h1>
            <p className={styles.productName}>{TIH_KAWOOO_PRODUCT.name}</p>
          </div>
          <span className={styles.paymentBadge}>
            {TIH_KAWOOO_PRODUCT.paymentMethod}
          </span>
        </header>

        <form className={styles.form} onSubmit={submitOrder}>
          <fieldset className={styles.packageFieldset}>
            <legend className={styles.label}>اختار العرض ديالك</legend>
            <div className={styles.packages}>
              {OFFERS.map((offer) => {
                const savingsDh = getTihKawoooOfferSavingsDh(offer.quantity);
                const highlightClass =
                  offer.highlight === "popular"
                    ? styles.packageOptionPopular
                    : offer.highlight === "best-value"
                      ? styles.packageOptionBestValue
                      : "";

                return (
                  <label
                    className={`${styles.packageOption} ${highlightClass}`}
                    key={offer.id}
                  >
                    <input
                      className={styles.packageRadio}
                      type="radio"
                      name="quantity"
                      value={offer.quantity}
                      checked={quantity === offer.quantity}
                      onChange={() => setQuantity(offer.quantity)}
                      required
                    />
                    <span className={styles.packageContent}>
                      <span className={styles.packageDetails}>
                        <span className={styles.packageInfo}>
                          <span className={styles.packageLabel}>
                            {offer.label}
                          </span>
                          {offer.badge && (
                            <span className={styles.packageBadge}>
                              {offer.badge}
                            </span>
                          )}
                          {savingsDh > 0 && (
                            <span className={styles.packageSaving}>
                              {offer.quantity === 3
                                ? "أكبر توفير"
                                : "توفير"}{" "}
                              <bdi dir="ltr">{savingsDh} DH</bdi>
                            </span>
                          )}
                        </span>
                        <span className={styles.packagePriceBlock}>
                          <span className={styles.packagePrice} dir="ltr">
                            {offer.priceDh} DH
                          </span>
                          {savingsDh > 0 && (
                            <s
                              className={styles.packageOriginalPrice}
                              dir="ltr"
                            >
                              {offer.priceDh + savingsDh} DH
                            </s>
                          )}
                        </span>
                      </span>
                      <span className={styles.radioMark} aria-hidden="true" />
                    </span>
                  </label>
                );
              })}
            </div>
            <p className={styles.savingsBasis}>
              التوفير محسوب مقارنة بثمن الوحدة الواحدة.
            </p>
          </fieldset>

          <dl className={styles.priceSummary} aria-live="polite">
            <div className={styles.summaryRow}>
              <dt>ثمن المنتج</dt>
              <dd dir="ltr">
                {selectedOffer.priceDh} {TIH_KAWOOO_PRODUCT.currency.label}
              </dd>
            </div>
            {selectedSavingsDh > 0 && (
              <div className={`${styles.summaryRow} ${styles.summarySaving}`}>
                <dt>التوفير</dt>
                <dd dir="ltr">
                  {selectedSavingsDh} {TIH_KAWOOO_PRODUCT.currency.label}
                </dd>
              </div>
            )}
            <div className={styles.summaryRow}>
              <dt>التوصيل</dt>
              <dd>{TIH_KAWOOO_PRODUCT.delivery.label}</dd>
            </div>
            <div className={styles.summaryTotal}>
              <dt>المجموع</dt>
              <dd dir="ltr">
                {totalDh} {TIH_KAWOOO_PRODUCT.currency.label}
              </dd>
            </div>
          </dl>

          <div className={styles.field}>
            <label className={styles.visuallyHidden} htmlFor="tih-order-name">
              الاسم الكامل
            </label>
            <FormIcon name="person" />
            <input
              id="tih-order-name"
              name="name"
              type="text"
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
              className={styles.input}
              placeholder="الاسم الكامل"
            />
          </div>

          <div className={styles.field}>
            <label className={styles.visuallyHidden} htmlFor="tih-order-phone">
              رقم الهاتف المغربي
            </label>
            <FormIcon name="phone" />
            <input
              ref={phoneInputRef}
              id="tih-order-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              dir="ltr"
              maxLength={24}
              required
              aria-invalid={phoneError ? true : undefined}
              aria-describedby={phoneError ? "tih-order-phone-error" : undefined}
              value={phone}
              onChange={(event) => {
                setPhone(event.target.value);
                setPhoneError(null);
              }}
              className={styles.input}
              placeholder="0612345678"
            />
            {phoneError && (
              <p className={styles.fieldError} id="tih-order-phone-error">
                {phoneError}
              </p>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.visuallyHidden} htmlFor="tih-order-city">
              المدينة
            </label>
            <FormIcon name="location" />
            <input
              id="tih-order-city"
              name="city"
              type="text"
              autoComplete="address-level2"
              minLength={2}
              maxLength={80}
              required
              className={styles.input}
              placeholder="مثال: الدار البيضاء"
            />
          </div>

          <button
            type="submit"
            className={styles.submitButton}
            disabled={
              submitting ||
              cooldownSecondsRemaining === null ||
              cooldownSecondsRemaining > 0
            }
          >
            {submitting
              ? "جارٍ تسجيل الطلب..."
              : cooldownSecondsRemaining === null
                ? "جارٍ التحقق..."
                : cooldownSecondsRemaining > 0
                  ? `عاود الطلب بعد ${cooldownSecondsRemaining} ثانية`
                  : "طلب دابا"}
          </button>

          {result?.kind === "error" && (
            <p className={styles.errorMessage} role="alert">
              {result.message}
            </p>
          )}
        </form>
          </>
        )}
      </div>
      {isBelowOrderForm && result?.kind !== "success" && (
        <aside
          className={styles.stickyPurchaseBar}
          aria-label={`طلب ${TIH_KAWOOO_PRODUCT.name}`}
        >
          <div className={styles.stickyPurchaseDetails}>
            <span className={styles.stickyProductName}>
              {TIH_KAWOOO_PRODUCT.name}
            </span>
            <span className={styles.stickyOffer}>
              {selectedOffer.label}
              <bdi dir="ltr">{selectedOffer.priceDh} DH</bdi>
            </span>
          </div>
          <button
            type="button"
            className={styles.stickyPurchaseButton}
            onClick={() => {
              const formElement = orderFormRef.current;
              if (!formElement) return;

              const targetTop =
                formElement.getBoundingClientRect().top + window.scrollY - 20;
              window.scrollTo({
                top: Math.max(0, targetTop),
                behavior: "smooth",
              });
            }}
          >
            اطلب الآن
          </button>
        </aside>
      )}
    </section>
  );
}
