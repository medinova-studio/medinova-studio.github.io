import { NextResponse } from "next/server";
import {
  createTestOrderRow,
  testLeadSchema,
} from "@/lib/shopTestOrder";
import {
  appendGoogleSheetsOrder,
} from "@/lib/googleSheetsOrders";
import type { GoogleSheetsOrderError } from "@/lib/googleSheetsOrders";

export const runtime = "nodejs";

const ERROR_STATUS: Record<GoogleSheetsOrderError, number> = {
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
    return NextResponse.json({ error: "invalid_lead_data" }, { status: 400 });
  }

  const parsedLead = testLeadSchema.safeParse(requestBody);
  if (!parsedLead.success) {
    return NextResponse.json({ error: "invalid_lead_data" }, { status: 400 });
  }

  const now = Date.now();
  const orderId = `TEST-${now}`;
  const row = createTestOrderRow(
    orderId,
    new Date(now),
    parsedLead.data
  );
  const result = await appendGoogleSheetsOrder(row);

  if (!result.success) {
    return NextResponse.json(
      { error: result.error },
      { status: ERROR_STATUS[result.error] }
    );
  }

  return NextResponse.json({ success: true, orderId });
}
