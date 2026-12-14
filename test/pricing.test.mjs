import test from "node:test"
import assert from "node:assert/strict"
import { quote } from "../src/pricing.mjs"

test("quote adds tax per night", () => {
  const rules = { baseRateCents: 10000, taxPercent: 18, currency: "INR" }
  assert.equal(quote(rules, 2), 23600)
})

test("loyalty discount applies before tax", () => {
  const rules = { baseRateCents: 10000, taxPercent: 18, loyaltyDiscountPercent: 10 }
  assert.equal(quote(rules, 3), 31860)
})