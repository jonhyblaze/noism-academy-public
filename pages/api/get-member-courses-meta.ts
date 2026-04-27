import { apolloClient } from "@/lib/apollo-client"
import { GET_MEMBER_COURSES_META } from "@/lib/queries"
import type { NextApiRequest, NextApiResponse } from "next"
import type { GetMemberCoursesResponse } from "@/types/member"
type Data = { courses: any } | { error: string; stack?: string }

export default async function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "GET") {
    return res.status(405).end("Method Not Allowed")
  }

  const { clerkId, courseId } = req.query

  if (typeof clerkId !== "string") {
    return res.status(400).json({ error: "Missing clerkId parameter" })
  }

  try {
    const { data } = await apolloClient.query<GetMemberCoursesResponse>({
      query: GET_MEMBER_COURSES_META,
      variables: { clerkId, courseId },
      fetchPolicy: "network-only" // always bypass cache
    })

    if (!data?.member) {
      return res.status(200).json({ courses: [] })
    }

    return res.status(200).json({ courses: data?.member?.courses || [] })
  } catch (error: unknown) {
    console.error("Error fetching member courses:", error)
    const err = error as Error

    return res.status(500).json({
      error: err.message || "Internal Server Error",
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined
    })
  }
}
