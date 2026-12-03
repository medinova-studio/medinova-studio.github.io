import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { appendGoogleSheetsOrder } from "@/lib/googleSheetsOrders";
import { createTihKawoooOrderRow, shopOrderSchema } from "@/lib/shopOrder";

export const runtime = "nodejs";

const ERROR_STATUS: Record<
  | "google_sheets_config_missing"
  | "sheet_headers_mismatch"
  | "sheet_tab_not_found"
  | "google_sheets_write_failed",
  number
> = {
  google_sheets_config_missing: 503,
  sheet_headers_mismatch: 409,
  sheet_tab_not_found: 400,
  google_sheets_write_failed: 502,
};

export async function POST(request: Request) {
  let requestBody: unknown;
  try {
    requestBody = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_order_data" }, { status: 400 });
  }

  const parsedOrder = shopOrderSchema.safeParse(requestBody);
  if (!parsedOrder.success) {
    return NextResponse.json({ error: "invalid_order_data" }, { status: 400 });
  }

  const orderId = `TK-${randomUUID().replace(/-/g, "").slice(0, 12).toUpperCase()}`;
  const orderRow = createTihKawoooOrderRow(
    new Date(),
    parsedOrder.data
  );
  const result = await appendGoogleSheetsOrder(orderRow);

  if (!result.success) {
    return NextResponse.json(
      { error: result.error },
      { status: ERROR_STATUS[result.error] }
    );
  }

  return NextResponse.json({
    success: true,
    orderId,
    totalDh: Number(orderRow[6]),
  });
}
