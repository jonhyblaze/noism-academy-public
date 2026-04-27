import { Currency } from "@/types/product"

type DatedItem = {
  date: string
}

export function sortByDate(arr: DatedItem[]): DatedItem[] {
  function parseStartDate(dateStr: string): Date {
    const regex = /^([A-Za-z]+)\s+(\d{1,2})(?:\s*-\s*([A-Za-z]+)?\s*(\d{1,2})),\s*(\d{4})$/
    const match = dateStr.match(regex)
    if (!match) return new Date(0) // fallback on invalid format

    const [_, startMonthStr, startDayStr, , , yearStr] = match
    const startMonth = new Date(`${startMonthStr} 1`).getMonth() // 0-indexed
    const startDay = parseInt(startDayStr, 10)
    const year = parseInt(yearStr, 10)

    return new Date(year, startMonth, startDay)
  }

  return [...arr].sort((a, b) => {
    const dateA = parseStartDate(a.date)
    const dateB = parseStartDate(b.date)
    return dateA.getTime() - dateB.getTime()
  })
}

export const computeCurrency = (currency: "usd" | "eur"): string => {
  const lowercased = currency?.toLowerCase()

  return (lowercased === "eur" && "€") || (lowercased === "usd" && "$") || "€"
}

export const capitalize = (word: string): string | null => {
  if (!word) {
    console.warn("Provide input")
    return null
  }
  if (typeof word !== "string") {
    console.warn("Input must be a string")
    return null
  }
  if (word.length === 0) {
    console.warn("Function applied, but the word is empty string")
    return ""
  }
  return word.charAt(0).toUpperCase() + word.slice(1)
}

type Product = {
  createdAt: string | Date
}

export const isProductFresh = (product: Product): boolean => {
  const createdAtDate = new Date(product.createdAt)
  const NINETY_DAYS = 1000 * 60 * 60 * 24 * 90

  return Date.now() - createdAtDate.getTime() < NINETY_DAYS
}

export const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const formatPrice = (
  price: number | number[],
  currency: Currency = "eur",
  addSymbol: boolean = true,
  locale = "en-US"
): string | null => {
  if (Array.isArray(price)) {
    return null
  }
  const formattedPrice = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0
  }).format(price)

  return `${addSymbol ? computeCurrency(currency!) : ""} ${formattedPrice}`
}

export function splitIntoTwoColumns<T>(items: T[]) {
  const mid = Math.ceil(items.length / 2)
  return [items.slice(0, mid), items.slice(mid)]
}

export const genSupportTicketId = (name: string) => {
  const now = new Date()

  // Helper function to format date components with leading zeros
  const formatPart = (part: string | number) => part.toString().padStart(2, "0")

  // 1. Generate a concise date and time string with dashes (YY-MM-DD-HH-MM-SS)
  const datePart =
    now.getFullYear().toString().slice(-2) +
    "-" +
    formatPart(now.getMonth() + 1) +
    "-" +
    formatPart(now.getDate()) +
    "-" +
    formatPart(now.getHours()) +
    "-" +
    formatPart(now.getMinutes()) +
    "-" +
    formatPart(now.getSeconds())

  // 2. Format the name for the ID (e.g., lowercase, no spaces)
  const namePart = name.toLowerCase().replace(/\s/g, "")

  // 3. Generate a 7-symbol unique ID using Math.random()
  const uidPart = Math.random().toString(36).slice(2, 9)

  // 4. Combine parts into the final format
  // The final format will be YY-MM-DD-HH-MM-SS-name-uid
  return `${datePart}-${namePart}-${uidPart}`
}
