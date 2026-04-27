import type { NextApiRequest, NextApiResponse } from "next"
import type { GetCourseByIdResponse } from "@/types/course"
import { apolloClient } from "@/lib/apollo-client"
import { GET_COURSE_BY_ID } from "@/lib/queries"

type Data = { course: GetCourseByIdResponse["course"] } | { error: string; stack?: string }

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "GET") {
    return res.status(405).end("Method Not Allowed")
  }

  const { courseId } = req.query

  if (!courseId) {
    return res.status(400).json({ error: "Missing courseId parameter" })
  }

  try {
    const { data } = await apolloClient.query({
      query: GET_COURSE_BY_ID,
      variables: { courseId }
    })

    if (!data || !data.course) {
      return res.status(404).json({ error: "Course not found" })
    }

    return res.status(200).json({ course: data.course })
  } catch (error) {
    console.error("Error fetching course data:", error)
    const err = error as Error
    return res.status(500).json({
      error: err.message,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    })
  }
}
