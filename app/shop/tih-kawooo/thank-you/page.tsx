import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Noto_Naskh_Arabic } from "next/font/google";
import { TIH_KAWOOO_PRODUCT } from "@/lib/products/tih-kawooo";
import formStyles from "../order-form.module.css";
import pageStyles from "../page.module.css";
import { productThemeStyle } from "../theme";

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tih-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "شكراً على طلبك | طيح كاووو",
  robots: {
    index: false,
    follow: false,
  },
};

type ThankYouPageProps = {
  searchParams: Promise<{
    orderId?: string | string[];
    quantity?: string | string[];
    totalDh?: string | string[];
  }>;
};

export default async function ThankYouPage({
  searchParams,
}: ThankYouPageProps) {
  const params = await searchParams;
  const orderId = typeof params.orderId === "string" ? params.orderId : "";
  const quantity =
    typeof params.quantity === "string" ? Number(params.quantity) : NaN;
  const totalDh =
    typeof params.totalDh === "string" ? Number(params.totalDh) : NaN;
  const offer = TIH_KAWOOO_PRODUCT.offers.find(
    (candidate) => candidate.quantity === quantity
  );

  if (
    !/^TK-[A-F0-9]{12}$/.test(orderId) ||
    !offer ||
    !Number.isSafeInteger(totalDh) ||
    totalDh !== offer.priceDh + TIH_KAWOOO_PRODUCT.delivery.feeDh
  ) {
    redirect("/shop/tih-kawooo");
  }

  return (
    <main
      className={`${pageStyles.page} ${arabic.variable}`}
      style={productThemeStyle}
      dir="rtl"
    >
      <section
        className={`${formStyles.section} ${formStyles.successSection}`}
        aria-labelledby="thank-you-title"
      >
        <div className={`${formStyles.card} ${formStyles.successCard}`}>
          <div className={formStyles.successView} role="status" aria-live="polite">
            <div className={formStyles.successConfetti} aria-hidden="true" />
            <div className={formStyles.successIcon} aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none">
                <circle
                  cx="24"
                  cy="24"
                  r="21"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <path
                  d="m14.5 24.5 6.2 6.2 13-14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <h1 className={formStyles.successTitle} id="thank-you-title">
              شكراً على ثقتك! 🎉
            </h1>
            <p className={formStyles.successLead}>
              توصلنا بمعلومات طلبك بنجاح
            </p>

            <ol className={formStyles.successSteps}>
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

            <aside className={formStyles.phoneReminder}>
              <h2>📱 خلي تلفونك قريب منك!</h2>
              <p>باش نأكدو معاك الطلب ونتافقو على تفاصيل التوصيل.</p>
            </aside>

            <section
              className={formStyles.orderDetails}
              aria-labelledby="submitted-order-title"
            >
              <div className={formStyles.orderDetailsHeader}>
                <Image
                  className={formStyles.productThumbnail}
                  src={TIH_KAWOOO_PRODUCT.images.orderConfirmation}
                  alt={`صورة ${TIH_KAWOOO_PRODUCT.name}`}
                  width={1024}
                  height={1024}
                  sizes="56px"
                  loading="lazy"
                />
                <h2 id="submitted-order-title">تفاصيل الطلب</h2>
              </div>
              <dl className={formStyles.orderDetailsList}>
                <div>
                  <dt>رقم الطلب</dt>
                  <dd dir="ltr">
                    <bdi>{orderId}</bdi>
                  </dd>
                </div>
                <div>
                  <dt>المنتج</dt>
                  <dd>{TIH_KAWOOO_PRODUCT.name}</dd>
                </div>
                <div>
                  <dt>العرض</dt>
                  <dd>{offer.label}</dd>
                </div>
                <div>
                  <dt>عدد الوحدات</dt>
                  <dd dir="ltr">
                    <bdi>{quantity}</bdi>
                  </dd>
                </div>
                <div className={formStyles.orderDetailsTotal}>
                  <dt>المجموع</dt>
                  <dd dir="ltr">
                    <bdi>
                      {totalDh} {TIH_KAWOOO_PRODUCT.currency.label}
                    </bdi>
                  </dd>
                </div>
              </dl>
            </section>

            <Link
              className={formStyles.thankYouLink}
              href="/shop/tih-kawooo"
            >
              الرجوع إلى صفحة المنتج
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
