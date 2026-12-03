import { afterEach, describe, expect, it, vi } from "vitest";
import { trackLead, trackPurchase } from "@/lib/analytics";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("order analytics", () => {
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
