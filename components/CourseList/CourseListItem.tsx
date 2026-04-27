import { useText } from "@/hooks/useText"
import { useAuth } from "@clerk/nextjs"
import { useCourseMeta } from "./hooks/useCourseMeta"
import { useCourseProgress } from "./hooks/useCourseProgress"
import { cn } from "@/lib/utils"
import { CLiLayout, CLiThumbnail, CLiHeader, CLiBody, CLiFooter } from "./CourseListElements"
import type { Course } from "@/types/product"
import routes from "@/data/routes"

type CLiProps = {
  variation: "public" | "private"
  index: number
  className?: string
  bg?: string
  course: Course
}

export default function CourseListItem({ course, variation, className, bg }: CLiProps) {
  const button = useText().text.button.states
  const dashboardText = useText().text.dashboard
  const { isSignedIn } = useAuth()
  const { courseData, labelsMap } = useCourseMeta(course)
  const lessonsLength = course.lessons ? course.lessons.length : 0
  const { courseProgress } = useCourseProgress(course.id, lessonsLength)


  const slug = `${isSignedIn ? routes.academy : routes.courses}/${course.slug}`

  return (
    <CLiLayout className={className} slug={slug}>
      <CLiThumbnail thumbnailUrl={course.thumbnail.url} index={course.index} />
      <div
        className={cn(
          "p-4 bg-white flex flex-col w-full justify-center group-hover md:p-8 xl:px-16 xl:py-10 ",
          bg && `$bg-{bg}`
        )}>
        <CLiHeader
          courseData={courseData}
          labels={labelsMap}
          courseProgress={courseProgress}
          certificate={dashboardText.certificate}
          variation={variation}
        />
        <CLiBody title={course.title} body={course.description} slug={slug} />
        <CLiFooter courseData={courseData} button={button} variation={variation} />
      </div>
    </CLiLayout>
  )
}
