import CourseView from "@/components/CourseView/CourseView"
import { SEOHead } from "@/components/SEO/SEOHead"
import { apolloClient } from "@/lib/apollo-client"
import { GET_COURSES_META, GET_COURSE_BY_SLUG } from "@/lib/queries"
import type { Course } from "@/types/product"
import type { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from "next"

// Fetch the paths for all available courses
export const getStaticPaths: GetStaticPaths = async () => {
  try {
    const { data } = await apolloClient.query({
      query: GET_COURSES_META
    })

    const paths = data.courses.map((course: Pick<Course, "slug">) => ({
      params: { slug: course.slug }
    }))

    return {
      paths,
      fallback: "blocking"
    }
  } catch (error) {
    console.error("Error fetching course paths:", error)
    return {
      paths: [],
      fallback: "blocking"
    }
  }
}

export const getStaticProps: GetStaticProps = async (context) => {
  const slug = context.params?.slug

  if (!slug|| typeof slug !== "string") {
    return { notFound: true }
  }

  try {
    const { data } = await apolloClient.query<{ course: Course }>({
      query: GET_COURSE_BY_SLUG,
      variables: { slug }
    })

    if (!data.course) {
      return {
        notFound: true
      }
    }

    const DAY_IN_SECONDS = 24 * 60 * 60

    return {
      props: {
        course: data.course
      },
      revalidate: DAY_IN_SECONDS
    }
  } catch (error) {
    console.error("Error fetching course data:", error)
    return {
      notFound: true
    }
  }
}

const BASE_URL = "https://noism-academy.com"

export default function CourseViewPage({ course }: InferGetStaticPropsType<typeof getStaticProps>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.title,
    description: course.description,
    provider: {
      "@type": "Organization",
      name: "NOISM Academy",
      url: BASE_URL
    },
    image: course.thumbnail?.url,
    url: `${BASE_URL}/courses/${course.slug}`,
    datePublished: course.publishedAt,
    dateModified: course.updatedAt
  }

  return (
    <>
      <SEOHead
        title={course.title}
        description={course.description}
        type="course"
        image={course.thumbnail?.url}
        url={`/courses/${course.slug}`}
        jsonLd={jsonLd}
      />
      <CourseView course={course} />
    </>
  )
}
