import { google } from "googleapis";
import { ORDER_HEADERS, quoteSheetRange } from "@/lib/shopTestOrder";

export type GoogleSheetsOrderError =
  | "google_sheets_config_missing"
  | "sheet_headers_mismatch"
  | "sheet_tab_not_found"
  | "google_sheets_write_failed";

export type GoogleSheetsOrderResult =
  | { success: true }
  | { success: false; error: GoogleSheetsOrderError };

function isServiceAccountCredentials(
  value: unknown
): value is { client_email: string; private_key: string } {
  return (
    typeof value === "object" &&
    value !== null &&
    "client_email" in value &&
    typeof value.client_email === "string" &&
    "private_key" in value &&
    typeof value.private_key === "string"
  );
}

export async function appendGoogleSheetsOrder(
  row: readonly string[]
): Promise<GoogleSheetsOrderResult> {
  if (row.length !== ORDER_HEADERS.length) {
    console.error("Google Sheets order row does not match the configured headers.");
    return { success: false, error: "google_sheets_write_failed" };
  }

  const serviceAccountJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID;
  const sheetTab = process.env.GOOGLE_SHEETS_ORDERS_TAB;

  if (!serviceAccountJson || !spreadsheetId || !sheetTab) {
    return { success: false, error: "google_sheets_config_missing" };
  }

  let credentials: unknown;
  try {
    credentials = JSON.parse(serviceAccountJson);
  } catch {
    console.error("GOOGLE_SERVICE_ACCOUNT_JSON is not valid JSON.");
    return { success: false, error: "google_sheets_config_missing" };
  }

  if (!isServiceAccountCredentials(credentials)) {
    console.error("Google service account JSON is missing required fields.");
    return { success: false, error: "google_sheets_config_missing" };
  }

  const auth = new google.auth.JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });
  const sheets = google.sheets({ version: "v4", auth });
  const headerRange = quoteSheetRange(sheetTab, "A1:I1");

  try {
    const headerResponse = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: headerRange,
      valueRenderOption: "UNFORMATTED_VALUE",
    });
    const headers = headerResponse.data.values?.[0] ?? [];
    if (
      headers.length !== ORDER_HEADERS.length ||
      ORDER_HEADERS.some((header, index) => headers[index] !== header)
    ) {
      return { success: false, error: "sheet_headers_mismatch" };
    }

    const appendResponse = await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: quoteSheetRange(sheetTab, "A:I"),
      valueInputOption: "RAW",
      insertDataOption: "INSERT_ROWS",
      requestBody: {
        values: [[...row]],
      },
    });

    if (!appendResponse.data.updates?.updatedRows) {
      console.error("Google Sheets append completed without adding a row.");
      return { success: false, error: "google_sheets_write_failed" };
    }

    return { success: true };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown Google Sheets error";
    if (message.startsWith("Unable to parse range:")) {
      console.error(
        "Google Sheets could not find the configured worksheet tab. Check GOOGLE_SHEETS_ORDERS_TAB."
      );
      return { success: false, error: "sheet_tab_not_found" };
    }

    console.error("Google Sheets order append failed:", message);
    return { success: false, error: "google_sheets_write_failed" };
  }
}
