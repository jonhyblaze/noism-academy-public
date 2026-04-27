export const formatPrice = (price: number, currency: "usd" | "eur" = "eur") => {
  const symbol = currency === "eur" ? "€" : "$"

  // Rule 1: Prices under 100 → show decimals (EU style)
  if (price < 100) {
    const formattedSmall = new Intl.NumberFormat("de-DE", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(price)

    return `${symbol} ${formattedSmall}`
  }

  // Rule 2: Prices 100+ → no decimals, but keep thousand separators
  const formattedLarge = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price)

  return `${symbol} ${formattedLarge}`
}
