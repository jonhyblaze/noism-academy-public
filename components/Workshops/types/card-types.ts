import { Workshop, Masterclass } from "@/types/product"
import { ReactNode } from "react"

export type ProductCardType = {
  product: Workshop | Masterclass
  button: string
  pathname: string
  className?: string
  bg?: string
}

export type CardLabelsType = {
  format: string
  duration?: string
  fresh?: boolean
  free?: boolean
  sale?: boolean
}

export type CardBodyType = {
  title: string
  body: string
  slug: string
}

export type CardLayoutType = {
  slug: string
  className?: string
  children: ReactNode
}
