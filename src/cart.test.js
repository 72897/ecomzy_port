import { expect, test } from "vitest";
import * as rules from "./cart";

const item = (price, quantity) => ({ price, quantity });

test("small orders pay for delivery, large ones do not", () => {
  expect(rules.cartTotals([item(10.1, 3)])).toEqual({ items: 3, goods: 30.3, delivery: 4.99, missing: 19.7, total: 35.29 });
  expect(rules.cartTotals([item(25, 2)])).toEqual({ items: 2, goods: 50, delivery: 0, missing: 0, total: 50 });
});
test("an empty cart costs nothing", () => {
  expect(rules.cartTotals([]).total).toBe(0);
});
test("discount codes", () => {
  expect(rules.applyCode(" welcome10 ", 59.99)).toEqual({ code: "WELCOME10", amount: 6 });
  expect(rules.applyCode("SAVE20", 99.99).error).toMatch(/from \$100/);
  expect(rules.applyCode("SAVE20", 100).amount).toBe(20);
  expect(rules.applyCode("constructor", 100).error).toMatch(/does not exist/);
});
