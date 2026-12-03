export const TIH_KAWOOO_PRODUCT = {
  slug: "tih-kawooo",
  sku: "melatonine30",
  name: "طيح كاووو",
  title: "طيح كاووو | لراحة ونوم عميق",
  tagline: "لراحة ونوم عميق",
  headline: "كتدخل للفراش ولكن النعاس ما كيبغيش يجي؟",
  category: "مكمل غذائي بالميلاتونين",
  market: {
    countryCode: "MA",
    countryName: "المغرب",
    countryNameEnglish: "Morocco",
  },
  language: {
    locale: "ar-MA",
    variety: "Moroccan Darija",
    direction: "rtl",
  },
  description:
    "مكمل الميلاتونين هو تركيبة طبيعية مصممة لدعم النوم الهادئ وتحقيق التوازن الداخلي",
  benefits: [
    "يساعد على تنظيم دورة النوم الطبيعية.",
    "يخفف التوتر ويدعم الاسترخاء قبل النوم.",
    "يُسهّل الاسترخاء والاستعداد للنوم.",
    "يدعم الاستيقاظ بنشاط وحيوية.",
  ],
  ingredients: ["Melatonin", "Magnesium", "Valerian", "L-Theanine", "Saffron"],
  offers: [
    {
      id: "one-unit",
      quantity: 1,
      label: "عرض علبة واحدة",
      badge: null,
      highlight: null,
      priceDh: 199,
    },
    {
      id: "two-units",
      quantity: 2,
      label: "2 علب",
      badge: "الأكثر اختياراً",
      highlight: "popular",
      priceDh: 299,
    },
    {
      id: "three-units",
      quantity: 3,
      label: "3 علب",
      badge: "أفضل قيمة",
      highlight: "best-value",
      priceDh: 399,
    },
  ],
  currency: {
    code: "MAD",
    label: "DH",
  },
  delivery: {
    feeDh: 0,
    label: "مجاني",
  },
  paymentMethod: "الدفع عند الاستلام",
  images: {
    orderConfirmation: "/images/tih-kawooo/product/product-mockup.jpg",
  },
  callsToAction: {
    primary: "طلب دابا",
    secondary: "اختار العرض ديالك وطلب دابا",
  },
  assurancesTitle: "ضمانات تطمّنك قبل ما تطلب",
  assurances: [
    {
      id: "after-sales",
      title: "خدمة ما بعد البيع",
      description:
        "إلى احتجتي مساعدة فالتتبع أو الاستعمال أو التأكيد، كاين تواصل مباشر وسريع طوال أيام الأسبوع.",
      icon: "support",
    },
    {
      id: "delivery",
      title: "توصيل سريع وآمن",
      description:
        "نوصلو طلبك حتى لباب البيت بتغليف مرتب ومحكم، باش توصلك علبة طيح كاووو 30 كبسولة بحالة ممتازة وجاهزة للاستعمال.",
      icon: "delivery",
    },
    {
      id: "cash-on-delivery",
      title: "الدفع عند الاستلام",
      description:
        "ما كاين حتى أداء مسبق. كتأكد الطلب ديالك وكتخلص غير منين يوصلك المنتج ليدك.",
      icon: "cash",
    },
  ],
  brand: {
    colors: {
      beige: "#F5E9D6",
      warmBrown: "#C89F76",
      deepPurple: "#493B54",
      sageGreen: "#A7B8A0",
      warmWhite: "#FFFDF8",
      darkCharcoal: "#292433",
    },
    mood: ["rose", "nude", "premium", "cozy"],
    fonts: {
      english: "Cormorant Garamond",
      arabic: "Noto Naskh Arabic",
    },
  },
  assetManifestPath: "/images/tih-kawooo/manifest.json",
} as const;

export function getTihKawoooOfferSavingsDh(quantity: number) {
  const singleUnitOffer = TIH_KAWOOO_PRODUCT.offers.find(
    (offer) => offer.quantity === 1
  );
  const selectedOffer = TIH_KAWOOO_PRODUCT.offers.find(
    (offer) => offer.quantity === quantity
  );

  if (!singleUnitOffer) {
    throw new Error("Tih Kawooo offers must include a single-unit price.");
  }
  if (!selectedOffer) {
    throw new RangeError(`Unsupported Tih Kawooo offer quantity: ${quantity}`);
  }

  return Math.max(
    0,
    singleUnitOffer.priceDh * selectedOffer.quantity - selectedOffer.priceDh
  );
}
