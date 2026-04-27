import type { Video } from "./media"

export type Lesson = {
  __typename: "Lesson"
  id: string
  duration: number
  title: string
  videosList: Video[]
}
