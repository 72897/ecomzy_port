import { expect, test } from "vitest";
import { products } from "./data";
import { categoriesOf, loadProducts, readSeen, rememberSeen, selectProducts } from "./shop";

const options = { query: "", category: "", sort: "" };

test("search, category and sorting", () => {
  expect(selectProducts(products, { ...options, query: "backpack laptop" })[0].id).toBe(1);
  const cheap = selectProducts(products, { ...options, category: "electronics", sort: "low" });
  expect(cheap.every((p) => p.category === "electronics")).toBe(true);
  expect(cheap.map((p) => p.price)).toEqual(cheap.map((p) => p.price).toSorted((a, b) => a - b));
  expect(selectProducts(products, { ...options, query: "zzz" })).toEqual([]);
});
test("each category once", () => {
  expect(categoriesOf(products)).toEqual(["electronics", "jewelery", "men's clothing", "women's clothing"]);
});
test("the built in list is used when the API fails, and the API is asked again later", async () => {
  expect((await loadProducts(async () => ({ ok: false, status: 500 }))).offline).toBe(true);
  const good = async () => ({ ok: true, json: async () => [{ id: 9 }] });
  expect(await loadProducts(good)).toEqual({ products: [{ id: 9 }], offline: false });
});
test("highest price and wishlist", () => {
  const cheap = selectProducts(products, { ...options, max: 10 });
  expect(cheap.length).toBeGreaterThan(0);
  expect(cheap.every((product) => product.price <= 10)).toBe(true);
  expect(selectProducts(products, { ...options, ids: [2, 1] }).map((product) => product.id)).toEqual([1, 2]);
  expect(selectProducts(products, { ...options, ids: [] })).toEqual([]);
});
test("seen products are kept once, newest first, at most nine", () => {
  const box = { value: "{broken", getItem: () => box.value, setItem: (_, value) => (box.value = value) };
  expect(rememberSeen(1, box)).toEqual([]);
  expect(rememberSeen(2, box)).toEqual([1]);
  expect(rememberSeen(1, box)).toEqual([2]);
  expect(readSeen(box)).toEqual([1, 2]);
  for (let id = 3; id < 20; id++) rememberSeen(id, box);
  expect(readSeen(box)).toHaveLength(9);
});
