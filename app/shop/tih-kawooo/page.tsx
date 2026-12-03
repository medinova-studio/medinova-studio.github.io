import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Cormorant_Garamond, Noto_Naskh_Arabic } from "next/font/google";
import OrderForm from "./order-form";
import styles from "./page.module.css";
import { TIH_KAWOOO_PRODUCT } from "@/lib/products/tih-kawooo";
import TihKawoooMetaPixel from "@/components/TihKawoooMetaPixel";

const arabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tih-arabic",
  display: "swap",
});

const english = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tih-english",
  display: "swap",
});

const HERO_IMAGE = {
  src: "/images/tih-kawooo/1_Hero.webp",
  width: 1024,
  height: 1536,
} as const;

const COMBINED_IMAGE = {
  src: "/images/tih-kawooo/OtherELementsOFLandingPAge.jpg",
  width: 1024,
  height: 19739,
} as const;

type ProductThemeStyle = CSSProperties & {
  "--tih-beige": string;
  "--tih-warm-brown": string;
  "--tih-deep-purple": string;
  "--tih-sage-green": string;
  "--tih-warm-white": string;
  "--tih-dark-charcoal": string;
};

const productThemeStyle: ProductThemeStyle = {
  "--tih-beige": TIH_KAWOOO_PRODUCT.brand.colors.beige,
  "--tih-warm-brown": TIH_KAWOOO_PRODUCT.brand.colors.warmBrown,
  "--tih-deep-purple": TIH_KAWOOO_PRODUCT.brand.colors.deepPurple,
  "--tih-sage-green": TIH_KAWOOO_PRODUCT.brand.colors.sageGreen,
  "--tih-warm-white": TIH_KAWOOO_PRODUCT.brand.colors.warmWhite,
  "--tih-dark-charcoal": TIH_KAWOOO_PRODUCT.brand.colors.darkCharcoal,
};

type AssuranceIconName = "support" | "delivery" | "cash";

function AssuranceIcon({ name }: { name: AssuranceIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {name === "support" && (
        <>
          <path d="M3.5 13v-2a8.5 8.5 0 0 1 17 0v2" />
          <path d="M3.5 12h3.8v7H5a1.5 1.5 0 0 1-1.5-1.5V12Z" />
          <path d="M20.5 12h-3.8v7H19a1.5 1.5 0 0 0 1.5-1.5V12Z" />
          <path d="M16.5 20a4 4 0 0 1-4 2H12" />
        </>
      )}
      {name === "delivery" && (
        <>
          <path d="M3 6.5h11v11H3z" />
          <path d="M14 10h4l3 3v4h-7z" />
          <circle cx="7.5" cy="18.5" r="1.5" />
          <circle cx="17.5" cy="18.5" r="1.5" />
        </>
      )}
      {name === "cash" && (
        <>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="12" cy="12" r="3" />
          <path d="M6 9v.01M18 15v.01" />
        </>
      )}
    </svg>
  );
}

const CTA_AREAS = [
  { section: "02", left: 203, top: 1325, width: 625, height: 160 },
  { section: "03", left: 195, top: 2842, width: 635, height: 164 },
  { section: "04", left: 208, top: 4385, width: 640, height: 162 },
  { section: "05", left: 228, top: 5970, width: 610, height: 120 },
  { section: "06", left: 224, top: 7460, width: 612, height: 132 },
  { section: "08", left: 220, top: 10132, width: 600, height: 96 },
  { section: "09", left: 220, top: 11550, width: 600, height: 178 },
  { section: "10", left: 224, top: 13094, width: 605, height: 168 },
  { section: "11", left: 225, top: 14638, width: 600, height: 154 },
  { section: "12", left: 110, top: 16092, width: 805, height: 170 },
  { section: "13", left: 202, top: 17700, width: 620, height: 155 },
  { section: "14", left: 105, top: 19430, width: 820, height: 150 },
] as const;

export const metadata: Metadata = {
  title: TIH_KAWOOO_PRODUCT.title,
  description: TIH_KAWOOO_PRODUCT.description,
  robots: {
    index: true,
    follow: true,
  },
};

export default function TihKawoooLandingPage() {
  return (
    <>
      <main
        className={`${styles.page} ${arabic.variable} ${english.variable}`}
        style={productThemeStyle}
        dir="rtl"
      >
        <section className={styles.hero} aria-label="الصورة الرئيسية">
          <Image
            src={HERO_IMAGE.src}
            alt="طيح كاووو - الصورة الرئيسية للمنتج"
            width={HERO_IMAGE.width}
            height={HERO_IMAGE.height}
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
            draggable={false}
            className={styles.image}
          />
        </section>

        <OrderForm />

        <section
          className={styles.combinedSection}
          aria-label="أقسام الصفحة من 02 إلى 14"
        >
          <div className={styles.combinedImageStage}>
            <Image
              src={COMBINED_IMAGE.src}
              alt="تصميم متصل يضم أقسام صفحة طيح كاووو من 02 إلى 14"
              width={COMBINED_IMAGE.width}
              height={COMBINED_IMAGE.height}
              sizes="(max-width: 1024px) 100vw, 1024px"
              quality={90}
              loading="lazy"
              draggable={false}
              className={styles.image}
            />
            {CTA_AREAS.map((area) => (
              <a
                key={area.section}
                href="#order-form"
                aria-label={`طلب دابا، قسم ${area.section}`}
                data-art-cta={area.section}
                className={styles.artCta}
                style={{
                  left: `${(area.left / COMBINED_IMAGE.width) * 100}%`,
                  top: `${(area.top / COMBINED_IMAGE.height) * 100}%`,
                  width: `${(area.width / COMBINED_IMAGE.width) * 100}%`,
                  height: `${(area.height / COMBINED_IMAGE.height) * 100}%`,
                }}
              >
                <span className={styles.screenReaderOnly}>طلب دابا</span>
              </a>
            ))}
          </div>
        </section>

        <section
          className={styles.assuranceSection}
          aria-labelledby="assurance-title"
        >
          <div className={styles.assuranceContent}>
            <h2 className={styles.assuranceTitle} id="assurance-title">
              {TIH_KAWOOO_PRODUCT.assurancesTitle}
            </h2>
            <div className={styles.assuranceList}>
              {TIH_KAWOOO_PRODUCT.assurances.map((assurance) => (
                <article className={styles.assuranceItem} key={assurance.id}>
                  <span className={styles.assuranceIcon}>
                    <AssuranceIcon name={assurance.icon} />
                  </span>
                  <div>
                    <h3 className={styles.assuranceItemTitle}>
                      {assurance.title}
                    </h3>
                    <p className={styles.assuranceDescription}>
                      {assurance.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <TihKawoooMetaPixel />
    </>
  );
}
