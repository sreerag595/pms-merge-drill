export function quote(rules, nights) {
  if (nights === 0) return 0

  const subtotal = rules.baseRateCents * nights
  const discountPercent = rules.loyaltyDiscountPercent ?? 0
  const discount = Math.round((subtotal * discountPercent) / 100)
  const taxable = subtotal - discount
  const nightlyTax = Math.round(((taxable / nights) * rules.taxPercent) / 100)

  return taxable + nightlyTax * nights
}
