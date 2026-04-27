import { useLocale } from "@/hooks/useLocale"
import { computeCurrency, isProductFresh } from "@/lib/helpers"
import type { Course } from "@/types/product"

export const useCourseMeta = (course: Course) => {
  const locale = useLocale()
  const computedCurrency = computeCurrency(course.currency)

  const levelsMap: Record<string, string> = {
    beginner: locale === "en" ? "Beginner" : "Anfänger",
    intermediate: locale === "en" ? "Intermediate" : "Fortgeschritten",
    advanced: locale === "en" ? "Advanced" : "Experte"
  }
  const labelsMap = {
    new: locale === "en" ? "New" : "Neu",
    sale: "Sale",
    free: locale === "en" ? "Free" : "Frei"
  }

  const courseData = {
    id: course.id,
    state: course.state,
    productType: course.productType,
    productFormat:course.productFormat,
    prices: course.prices,
    onSalePrices: course.onSalePrices,
    priceState: course.priceState,
    priceModel: course.priceModel,
    computedCurrency: computedCurrency,
    onSale: course?.priceState === "sale",
    isFree: course?.priceState === "free",
    isFresh: isProductFresh(course),
    level: levelsMap[course.level ?? "beginner"],
    language: course.language
  }

  return {
    labelsMap,
    courseData
  }
}
