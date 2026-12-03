const sheetOrderDateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Africa/Casablanca",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatShopOrderDate(date: Date): string {
  return sheetOrderDateFormatter.format(date);
}
