import { describe, expect, it } from "vitest";
import { getTihKawoooOfferSavingsDh } from "./tih-kawooo";

describe("Tih Kawooo offer savings", () => {
  it.each([
    [1, 0],
    [2, 49],
    [3, 148],
  ])("returns %i-unit savings of %i DH", (quantity, expectedSavings) => {
    expect(getTihKawoooOfferSavingsDh(quantity)).toBe(expectedSavings);
  });

  it("rejects quantities that do not match an offer", () => {
    expect(() => getTihKawoooOfferSavingsDh(4)).toThrow(RangeError);
  });
});
