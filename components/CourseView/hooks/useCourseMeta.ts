import { useState } from "react"
import { computeCurrency, isProductFresh } from "@/lib/helpers"
import type { Course, PriceModel } from "@/types/product"

export function useCourseMeta(course: Course) {
  const computedCurrency = computeCurrency(course.currency)
  // Initialize with course price for flat-rate courses, or 0 for tiered courses (will be set when tier is selected)
  const initialPrice = course.priceModel === "flatRate"
    ? (course.priceState === "sale" && course.onSalePrices?.[0] ? course.onSalePrices?.[0] : course.prices?.[0] ?? 0)
    : 0
  const [selectedPrice, setSelectedPrice] = useState(initialPrice)
  const [selectedTierName, setSelectedTierName] = useState<string | undefined>(undefined)

  const enrollmentData = {
    courseId: course?.id,
    title: course.title,
    // price: course.priceState === "sale" && course.onSalePrice ? course.onSalePrice : course.price
    price: selectedPrice,
    selectedTierName: selectedTierName
  }

  const seedPriceMatrix = () => {
    const priceMatrix: number[][] = []
    const tiers: PriceModel[] = ["tieredDouble", "tieredTripple"]
    const hasPrices = Array.isArray(course.prices) && Array.isArray(course.onSalePrices)

    if (tiers.includes(course.priceModel) && hasPrices) {
      course.prices?.forEach((regularPrice, index) => {
        const salePrice = course.onSalePrices?.[index] ?? 0
        priceMatrix.push([salePrice, regularPrice])
      })
    }

    return priceMatrix
  }

  const courseMap = {
    state: course.state,
    title: course.title,
    description: course.description,
    language: course.language,
    priceState: course.priceState,
    priceModel: course.priceModel,
    computedCurrency: computedCurrency as "$" | "€",
    labels: {
      onSale: course.priceState === "sale",
      isFree: course.priceState === "free",
      isFresh: isProductFresh(course),
      level: course.level,
      format: course.productFormat
    },
    priceMatrix: seedPriceMatrix()
  }


  return {
    enrollmentData,
    courseMap,
    setSelectedPrice,
    setSelectedTierName
  }
}
