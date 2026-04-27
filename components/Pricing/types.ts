import { List } from "@/types/models"

export type CardPropsT = Pick<
  List,
  "title" | "subtitle" | "label" | "body" | "id" | "subLists" | "button"
>

export type PricingPropsT = Pick<List, "title" | "subtitle" | "body"> & {
  customBody?: string[]
  cards: CardPropsT[]
  viewCurriculums: boolean
}
