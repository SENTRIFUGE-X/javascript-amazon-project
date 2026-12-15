import { products, getProduct } from "../../data/products.js";
describe("test suite: products", () => {
  it("gets the product name", () => {
    const product = getProduct("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(product.name).toBe("Black and Gray Athletic Cotton Socks - 6 Pairs");
  });

  it("gets the product price", () => {
    const product = getProduct("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");
    expect(product.priceCents).toBe(1090);
  });

  it("returns undefined for a product that does not exist", () => {
    const product = getProduct("does-not-exist or unknown-product");
    expect(product).toBeUndefined();
  });

  it("gets the product price", () => {
    const product = getProduct("3ebe75dc-64d2-4137-8860-1f5a963e534b");
    expect(product.getPrice()).toBe("$20.67");
  });

  it("gets the correct star rating URL", () => {
    const product = getProduct("e43638ce-6aa0-4b85-b27f-e1d07eb678c6");

    expect(product.getStarsUrl()).toBe("images/ratings/rating-45.png");
  });
});

describe("test suite: clothing", () => {
  it("generates the correct size chart link", () => {
    const clothing = getProduct("83d4ca15-0f35-48f5-b7a3-1ea210004f2e");

    expect(clothing.extraInfoHTML()).toContain(
      "images/clothing-size-chart.png",
    );
  });
});

describe("test suite: appliance", () => {
  it("generates the correct instructions and warranty links", () => {
    const appliance = getProduct("c2a82c5e-aff4-435f-9975-517cfaba2ece");
    expect(appliance.extraInfoHTML()).toContain(
      "images/appliance-instructions.png",
    );
    expect(appliance.extraInfoHTML()).toContain(
      "images/appliance-warranty.png",
    );
  });

  it("displays the instructions and warranty texts", () => {
    const appliance = getProduct("c2a82c5e-aff4-435f-9975-517cfaba2ece");

    const html = appliance.extraInfoHTML();

    expect(html).toContain("Instructions");
    expect(html).toContain("Warranty");
  });
});
