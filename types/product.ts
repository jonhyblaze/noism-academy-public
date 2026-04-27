import type { Asset, Video } from "@/types/media"
import type { Lesson } from "@/types/lesson"
import type { Language, CourseState, Goal, Program } from "@/types/course"
import { CTA, List, QA, Teacher, Event } from "./models"
export type WorkshopState = "upcoming" | "active" | "finished"
export type ProductLevel = "beginner" | "intermediate" | "advanced"
export type ProductType = "course" | "workshop" | "masterclass"
export type ProductFormat = "inPerson" | "online" | "private"
export type PriceState = "free" | "full" | "sale"
export type PriceModel = "flatRate" | "tieredDouble" | "tieredTripple" | "subscription"
export type Currency = "usd" | "eur"
export type Product = Course | Workshop

export type Course = {
  __typename: "Course"
  index: number
  id: string
  slug: string
  createdAt: string
  updatedAt: string
  publishedAt: string
  state: CourseState
  productType: Extract<ProductType, "course">
  productFormat: Extract<ProductFormat, "online">
  currency: Currency
  title: string
  description: string
  overview?: string
  prices?: number[]
  onSalePrices?: number[]
  priceModel: PriceModel
  priceState: PriceState
  level: ProductLevel
  language: Language
  duration: number
  thumbnail: Asset
  teacher: Teacher
  introVideo: Video
  lessons?: Lesson[]
  goals?: Goal[]
  program?: Program[]
  programPdf?: Asset
  callToAction: CTA
  priceList?: List
}

export interface BaseInPersonProduct {
  id: string
  index: number
  createdAt: string
  updatedAt: string
  title: string
  subtitle: string
  slug: string
  cover: Asset
  thumbnail: Asset
  duration: number
  productFormat: ProductFormat
  priceState: PriceState
  currency: Currency
  teacher: Teacher
  level?: ProductLevel
  faq?: QA[]
  curriculum?: List
}

export interface Workshop extends BaseInPersonProduct {
  __typename: "Workshop"
  state: WorkshopState
  productType: Extract<ProductType, "workshop">
  events: Event[]
  price?: number
}

export interface Masterclass extends BaseInPersonProduct  {
  __typename: "Masterclass"
  productType: Extract<ProductType, "masterclass">
  about: List
  target: List
  takeaways: List
  pricing: List
  flow: List
  prices?: number[]
  price?: number | null
}
