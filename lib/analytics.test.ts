import { afterEach, describe, expect, it, vi } from "vitest";
import { filterTikTokContents, trackLead, trackPurchase } from "@/lib/analytics";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("order analytics", () => {
  it("filters TikTok contents without a non-empty string content_id", () => {
    expect(
      filterTikTokContents([
        { content_id: " melatonine30 " },
        { content_id: "" },
        { content_id: "   " },
        { content_id: null },
        { price: 199 },
        null,
      ])
    ).toEqual([{ content_id: "melatonine30" }]);
  });

  it("tracks a lead in Meta and GA4 without sending customer fields", () => {
    const fbq = vi.fn();
    const gtag = vi.fn();
    vi.stubGlobal("window", { fbq, gtag });

    trackLead({
      content_ids: ["melatonine30"],
      content_type: "product",
      value: 299,
      currency: "MAD",
    });

    expect(fbq).toHaveBeenCalledWith("track", "Lead", {
      content_ids: ["melatonine30"],
      content_type: "product",
      value: 299,
      currency: "MAD",
    });
    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", {
      content_ids: ["melatonine30"],
      content_type: "product",
      value: 299,
      currency: "MAD",
    });
  });

  it("tracks a confirmed order as a Meta and GA4 purchase", () => {
    const fbq = vi.fn();
    const gtag = vi.fn();
    vi.stubGlobal("window", { fbq, gtag });

    trackPurchase({
      transactionId: "order-123",
      contentName: "طيح كاووو",
      contentId: "melatonine30",
      value: 299,
      numItems: 2,
    });

    expect(fbq).toHaveBeenCalledWith("track", "Purchase", {
      content_type: "product",
      content_ids: ["melatonine30"],
      content_name: "طيح كاووو",
      num_items: 2,
      value: 299,
      currency: "MAD",
    });
    expect(gtag).toHaveBeenCalledWith("event", "purchase", {
      transaction_id: "order-123",
      currency: "MAD",
      value: 299,
      items: [
        {
          item_id: "melatonine30",
          item_name: "طيح كاووو",
          price: 149.5,
          quantity: 2,
        },
      ],
    });
  });
});
