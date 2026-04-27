import WorkshopTemplate from "@/templates/workshop-template"
import { apolloClient } from "@/lib/apollo-client"
import { SEOHead } from "@/components/SEO/SEOHead"
import { GET_WORKSHOP_BY_SLUG, GET_ALL_WORKSHOPS_SLUGS } from "@/lib/queries"
import { Workshop } from "@/types/product"
import { GetStaticPaths, GetStaticProps, NextPage } from "next"
import routes from "@/data/routes"

type WorkshopParams = {
  slug: string
}

export const getStaticPaths: GetStaticPaths<WorkshopParams> = async () => {
  try {
    const result = await apolloClient.query({
      query: GET_ALL_WORKSHOPS_SLUGS
    })

    // Use optional chaining for safe access
    const workshops = result.data?.workshops || []

    const paths = workshops
      .filter((item: Pick<Workshop, "slug">) => item.slug) // Filter out items with missing slugs
      .map((item: Pick<Workshop, "slug">) => ({
        params: { slug: item.slug }
      }))

    return {
      paths,
      fallback: false
    }
  } catch (error) {
    console.error("Error fetching workshop slugs:", error)
    // On failure, return an empty set of paths to let the build proceed
    return {
      paths: [],
      fallback: false
    }
  }
}

type WorkshopsProps = {
  workshop: Workshop
}

export const getStaticProps: GetStaticProps<WorkshopsProps, WorkshopParams> = async (context) => {
  const slug = context.params?.slug

  if (!slug || typeof slug !== "string") {
    // Should not happen if getStaticPaths is correct, but good to handle.
    return { notFound: true }
  }

  try {
    const result = await apolloClient.query({
      query: GET_WORKSHOP_BY_SLUG,
      variables: { slug }
    })

    const workshop = result.data?.workshops?.[0]

    // 3. Data Validation
    if (!workshop) {
      // Data was fetched, but the resource doesn't exist (404)
      return { notFound: true }
    }

    const DAY_IN_SECONDS = 24 * 60 * 60

    return {
      props: {
        workshop
      },
      revalidate: DAY_IN_SECONDS * 5
    }
  } catch (err) {
    console.error("Error fetching workshop data:", err)
    return { notFound: true }
  }
}

const BASE_URL = "https://noism-academy.com"

type PageProps = {
  workshop: Workshop
}

const WorkshopPage: NextPage<PageProps> = ({ workshop }) => {
  const description = workshop.subtitle || `Group Class: ${workshop.title}`

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: workshop.title,
    description,
    image: workshop.cover?.url ?? workshop.thumbnail?.url,
    url: `${BASE_URL}/group-classes/${workshop.slug}`,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode"
  }

  return (
    <>
      <SEOHead
        title={workshop.title}
        description={description}
        type="event"
        image={workshop.cover?.url ?? workshop.thumbnail?.url}
        url={`${routes.workshops}/${workshop.slug}`}
        jsonLd={jsonLd}
      />
      <WorkshopTemplate workshop={workshop} />
    </>
  )
}

export default WorkshopPage
