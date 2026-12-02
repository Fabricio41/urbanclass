import test from "node:test";
import assert from "node:assert/strict";
import {DEFAULT_CATEGORIES, SEED_PRODUCTS, applyCatalogUpdates, cartTotal, formatPrice} from "../js/data.js";

test("the demonstration catalog contains at least sixteen distinct products", () => {
  assert.ok(SEED_PRODUCTS.length >= 16);
  assert.equal(new Set(SEED_PRODUCTS.map((product) => product.id)).size, SEED_PRODUCTS.length);
});

test("the catalog covers every requested category and has usable product details", () => {
  for (const category of DEFAULT_CATEGORIES) {
    assert.ok(SEED_PRODUCTS.some((product) => product.category === category), `Missing category: ${category}`);
  }
  for (const product of SEED_PRODUCTS) {
    assert.ok(product.name && product.description && product.image);
    assert.ok(product.price > 0);
    assert.ok(product.stock >= 0);
    assert.ok(product.sizes.length > 0);
    assert.ok(product.colors.length > 0);
  }
});

test("cart totals use line price times quantity", () => {
  assert.equal(cartTotal([{price:89.9,quantity:2},{price:10,quantity:1}]), 189.8);
  assert.equal(cartTotal([]), 0);
});

test("prices are formatted as Brazilian currency", () => {
  assert.equal(formatPrice(89.9), "R$ 89,90");
});

test("the Essential shirt price update also applies to the previous demo catalog", () => {
  const [updated] = applyCatalogUpdates([{id:"uc-001",price:89.9,oldPrice:109.9}]);
  assert.equal(updated.price, 65);
  assert.equal(updated.oldPrice, 89.9);
  const [customized] = applyCatalogUpdates([{id:"uc-001",price:75,oldPrice:95}]);
  assert.equal(customized.price, 75);
});
