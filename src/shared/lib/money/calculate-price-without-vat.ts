export const DEFAULT_VAT_RATE = 20

export function calculatePriceWithoutVat(
  priceWithVat: number,
  vatRate = DEFAULT_VAT_RATE,
): number {
  const vatMultiplier = 1 + vatRate / 100

  return Math.round((priceWithVat / vatMultiplier) * 100) / 100
}
