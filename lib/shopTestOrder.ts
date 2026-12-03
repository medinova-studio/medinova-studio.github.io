import { z } from "zod";
import { formatShopOrderDate } from "@/lib/shopOrderDate";

export const ORDER_HEADERS = [
  "date_order",
  "full_name",
  "phone",
  "address",
  "sku",
  "qte",
  "price",
  "note",
  "delivery_note",
] as const;

const normalizeText = (value: string) =>
  value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim();

const normalizePhone = (value: string) =>
  value
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[\s()-]/g, "");

export const testLeadSchema = z.object({
  name: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().min(2).max(100)),
  phone: z
    .string()
    .trim()
    .max(24)
    .transform(normalizePhone)
    .pipe(z.string().regex(/^\+?\d{7,15}$/)),
  city: z
    .string()
    .transform(normalizeText)
    .pipe(z.string().min(2).max(80)),
  quantity: z.number().int().min(1).max(99),
});

export type TestLead = z.infer<typeof testLeadSchema>;

export function createTestOrderRow(
  orderId: string,
  orderDate: Date,
  lead: TestLead
): string[] {
  return [
    formatShopOrderDate(orderDate),
    lead.name,
    lead.phone,
    `Test city: ${lead.city}`,
    "TEST-PRODUCT-001",
    String(lead.quantity),
    "0",
    `${orderId} | TEST ROW - safe to delete after connection test`,
    "TEST DATA - no real delivery",
  ];
}

export function quoteSheetRange(tabName: string, range: string): string {
  if (/^[A-Za-z0-9_]+$/.test(tabName)) {
    return `${tabName}!${range}`;
  }
  return `'${tabName.replace(/'/g, "''")}'!${range}`;
}

