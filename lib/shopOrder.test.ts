import { describe, expect, it } from "vitest";
import { createTihKawoooOrderRow, shopOrderSchema } from "@/lib/shopOrder";
import { ORDER_HEADERS } from "@/lib/shopTestOrder";

describe("Tih Kawooo orders", () => {
  it("normalizes Moroccan local and international phone formats", () => {
    expect(
      shopOrderSchema.parse({
        name: "سارة علي",
        phone: "٠٦١-٢٣٤-٥٦٧٨",
        city: "الدار البيضاء",
        quantity: 1,
      }).phone
    ).toBe("0612345678");

    expect(
      shopOrderSchema.parse({
        name: "سارة علي",
        phone: "+212 6 12 34 56 78",
        city: "الدار البيضاء",
        quantity: 1,
      }).phone
    ).toBe("+212612345678");
  });

  it("rejects phone numbers outside Morocco and packages not offered", () => {
    const baseOrder = {
      name: "سارة علي",
      phone: "0612345678",
      city: "الدار البيضاء",
      quantity: 1,
    };

    expect(
      shopOrderSchema.safeParse({ ...baseOrder, phone: "0911234567" }).success
    ).toBe(false);
    expect(
      shopOrderSchema.safeParse({ ...baseOrder, quantity: 4 }).success
    ).toBe(false);
  });

  it("writes each selected offer's exact total into the order row", () => {
    const prices = [199, 349, 449];

    for (const [index, quantity] of [1, 2, 3].entries()) {
      const order = shopOrderSchema.parse({
        name: "TEST ORDER",
        phone: "0600000000",
        city: "الدار البيضاء",
        quantity,
      });
      const row = createTihKawoooOrderRow(
        new Date("2026-12-02T00:00:00.000Z"),
        order
      );

      expect(row).toHaveLength(ORDER_HEADERS.length);
      expect(row[0]).toBe("02/12/2026");
      expect(row[1]).toBe("TEST ORDER");
      expect(row[2]).toBe("0600000000");
      expect(row[3]).toBe("الدار البيضاء");
      expect(row[4]).toBe("melatonine30");
      expect(row[5]).toBe(String(quantity));
      expect(row[6]).toBe(String(prices[index]));
      expect(row[7]).toBe("");
      expect(row[8]).toBe("");
    }
  });

  it("uses the Morocco calendar date when formatting sheet order dates", () => {
    const order = shopOrderSchema.parse({
      name: "TEST ORDER",
      phone: "0600000000",
      city: "الدار البيضاء",
      quantity: 1,
    });

    const row = createTihKawoooOrderRow(
      new Date("2026-12-02T23:30:00.000Z"),
      order
    );

    expect(row[0]).toBe("03/12/2026");
  });
});
