import { z } from "zod";
import { TIH_KAWOOO_PRODUCT } from "@/lib/products/tih-kawooo";
import { formatShopOrderDate } from "@/lib/shopOrderDate";

const normalizeText = (value: string) =>
  value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();

const normalizeMoroccanPhone = (value: string) => {
  const digitsNormalized = value
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)));
  const compact = digitsNormalized.replace(/[\s().-]/g, "");

  if (compact.startsWith("00")) {
    return `+${compact.slice(2)}`;
  }
  if (compact.startsWith("212")) {
    return `+${compact}`;
  }
  return compact;
};

export const moroccanPhoneSchema = z
  .string()
  .trim()
  .max(24)
  .transform(normalizeMoroccanPhone)
  .pipe(z.string().regex(/^(?:0[5-7]\d{8}|\+212[5-7]\d{8})$/));

export const shopOrderSchema = z.object({
  name: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().min(2).max(100)),
  phone: moroccanPhoneSchema,
  city: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().min(2).max(80)),
  quantity: z.union([z.literal(1), z.literal(2), z.literal(3)]),
});

export type ShopOrder = z.infer<typeof shopOrderSchema>;

export function createTihKawoooOrderRow(
  orderDate: Date,
  order: ShopOrder
): string[] {
  const offer = TIH_KAWOOO_PRODUCT.offers.find(
    (candidate) => candidate.quantity === order.quantity
  );
  if (!offer) {
    throw new Error("Validated order has no matching product offer.");
  }

  return [
    formatShopOrderDate(orderDate),
    order.name,
    order.phone,
    order.city,
    TIH_KAWOOO_PRODUCT.sku,
    String(order.quantity),
    String(offer.priceDh + TIH_KAWOOO_PRODUCT.delivery.feeDh),
    "",
    "",
  ];
}
