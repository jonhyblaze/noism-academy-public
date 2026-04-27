import FAQ from "@/components/FAQ/FAQ"
import CTA from "@/components/UI/CTA"
import Testimonials from "@/components/Testimonials"
import { useText } from "@/hooks/useText"
import { apolloClient } from "@/lib/apollo-client"
import { GET_PUBLIC_COURSES } from "@/lib/queries"
import { CourseListLayout, CourseList } from "@/components/CourseList/CourseList"
import type { Course } from "@/types/product"
import type { FAQModel, QA } from "@/types/models"
import { SEOHead } from "@/components/SEO/SEOHead"
import routes from "@/data/routes"

export const getStaticProps = async () => {
  try {
    const coursesResult = await apolloClient.query({ query: GET_PUBLIC_COURSES })
    // Perform a deep clone to ensure the array is mutable
    const courses: Course[] = coursesResult.data?.courses
      ? JSON.parse(JSON.stringify(coursesResult.data.courses))
      : []

    const sortedCourses: Course[] = courses.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    })

    return {
      props: {
        courses: sortedCourses,
        faq: coursesResult?.data?.faqs[0] || null
      },
      revalidate: 3600 * 12
    }
  } catch (error) {
    console.error("Error fetching courses:", error)
    return {
      props: {
        courses: [],
        faq: null
      }
    }
  }
}

type PageProps = {
  courses: Course[]
  faq: FAQModel & {
    coursesFaq: QA[]
  }
}

export default function CoursesPage({ courses, faq }: PageProps) {
  const { text } = useText()
  return (
    <>
      <SEOHead
        title="Education for hair artists"
        description="Premium online courses, for modern hair artists. Learn with NOISM Academy and elevate your craft and transform your career."
        type="website"
        url={routes.courses}
        image="/img/workshops-hero.webp"
      />
      <main className="bg-wild-sand-50">
        <CourseListLayout>
          <h2 className="h2 mb-4 xl:mb-8">{text.courses.title}</h2>
          <CourseList className="flex flex-col pt-6" displayCourses={courses} />
        </CourseListLayout>
        <Testimonials className="px-5 py-10 md:p-10 xl:px-34 xl:py-16" />
        <FAQ className="bg-wild-sand-50" qaList={faq.coursesFaq} />
        <CTA text={text.contactLink} variant="default" link="/contact" />
      </main>
    </>
  )
}
