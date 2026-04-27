import type { ListItem } from "./models"
export type Language = "en" | "de" | "pt" | "ru"
export type CourseState = "upcoming" | "active" | "archived" | "legacy"

export type Goal = {
  __typename: "ListItem"
  id: string
  title: string
}

export type Program = {
  __typename: "ListItem"
  id: string
  title: string
  subList: ListItem[]
}

export type GetCourseByIdResponse = {
  course: {
    id: string
    title: string
    description: string
  } | null
}
