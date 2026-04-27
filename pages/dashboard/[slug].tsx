import CourseView from "@/components/CourseView/CourseView"
import CoursePlay from "@/components/CoursePlay/CoursePlay"
import { useAuth } from "@clerk/nextjs"
import { useQuery } from "@apollo/client"
import { useRouter } from "next/router"
import { GET_COURSE_AND_ENROLLMENT } from "@/lib/queries"
import type { Course } from "@/types/product"
import type { Member } from "@/types/models"

type CourseQueryT = {
  course: Course
  member: Member
}

const CoursePlayPage = () => {
  const router = useRouter()
  const slug = router.query.slug as string | undefined

  const { isSignedIn, userId, isLoaded: authLoaded } = useAuth()

  const { data, loading, error } = useQuery<CourseQueryT>(GET_COURSE_AND_ENROLLMENT, {
    variables: { slug: slug, clerkId: userId },
    skip: !router.isReady || !slug || !userId,
    fetchPolicy: "network-only"
  })

  const course = data?.course
  const isOwner = isSignedIn && (data?.member?.courses?.length ?? 0) > 0

  if (!authLoaded || loading) {
    return <div className="h-screen mx-auto">{/*<h1 className="h1">Loading state</h1>*/}</div>
  }

  if (error) {
    return (
      <div className="h-screen mx-auto">
        {/* Handle the error */}
        <p>Something went wrong while fetching course data.</p>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="h-screen mx-auto">
        <p>Course not found.</p>
      </div>
    )
  }

  return (
    <>
      {isOwner ? (
        <CoursePlay course={course} />
      ) : (
        <CourseView course={course} />
      )}
    </>
  )
}

export default CoursePlayPage
