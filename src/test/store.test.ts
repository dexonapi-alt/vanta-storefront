import { describe, expect, it } from "vitest";
import { products, filterProducts, subtotal } from "@/features/store/catalog";
describe("VANTA catalog and shopping rules", () => {
  it("contains at least 16 distinct products", () => {
    expect(products.length).toBeGreaterThanOrEqual(16);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });
  it("contains five tees", () =>
    expect(products.filter((p) => p.category === "tees")).toHaveLength(5));
  it("contains four hoodies", () =>
    expect(products.filter((p) => p.category === "hoodies")).toHaveLength(4));
  it("contains three outerwear products", () =>
    expect(products.filter((p) => p.category === "outerwear")).toHaveLength(3));
  it("contains four bottoms", () =>
    expect(products.filter((p) => p.category === "bottoms")).toHaveLength(4));
  it("calculates a bag subtotal using variant quantities", () =>
    expect(
      subtotal([
        { productId: "essential-heavyweight-tee", color: "Chalk", size: "M", quantity: 2 },
        { productId: "core-pullover-hoodie", color: "Charcoal", size: "L", quantity: 1 },
      ]),
    ).toBe(194));
  it("searches actual product names and categories", () => {
    expect(filterProducts("all", "hoodies", "", "", 200, "featured")).toHaveLength(4);
    expect(
      filterProducts("all", "essential heavyweight", "", "", 200, "featured").map((p) => p.name),
    ).toEqual(["Essential Heavyweight Tee"]);
  });
  it("combines category, size, color and price filters", () =>
    expect(filterProducts("tees", "", "M", "Chalk", 44, "low").map((p) => p.price)).toEqual([
      42, 44,
    ]));
  it("sorts prices high to low", () => {
    const result = filterProducts("all", "", "", "", 200, "high");
    expect(result[0]?.price).toBe(168);
    expect(result.at(-1)?.price).toBe(42);
  });
});
