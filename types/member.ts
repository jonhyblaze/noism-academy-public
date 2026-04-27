export type GetMemberCoursesResponse = {
  member: {
    id: string
    courses: {
      id: string
      title: string
      slug: string
      thumbnail: { url: string }
    }[]
  } | null
}
