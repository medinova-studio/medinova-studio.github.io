import type { CSSProperties } from "react";
import { TIH_KAWOOO_PRODUCT } from "@/lib/products/tih-kawooo";

type ProductThemeStyle = CSSProperties & {
  "--tih-beige": string;
  "--tih-warm-brown": string;
  "--tih-deep-purple": string;
  "--tih-sage-green": string;
  "--tih-warm-white": string;
  "--tih-dark-charcoal": string;
};

export const productThemeStyle: ProductThemeStyle = {
  "--tih-beige": TIH_KAWOOO_PRODUCT.brand.colors.beige,
  "--tih-warm-brown": TIH_KAWOOO_PRODUCT.brand.colors.warmBrown,
  "--tih-deep-purple": TIH_KAWOOO_PRODUCT.brand.colors.deepPurple,
  "--tih-sage-green": TIH_KAWOOO_PRODUCT.brand.colors.sageGreen,
  "--tih-warm-white": TIH_KAWOOO_PRODUCT.brand.colors.warmWhite,
  "--tih-dark-charcoal": TIH_KAWOOO_PRODUCT.brand.colors.darkCharcoal,
};
