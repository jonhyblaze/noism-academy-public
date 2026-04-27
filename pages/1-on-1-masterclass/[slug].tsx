import MasterclassTemplate from "@/templates/masterclass-template"
import { apolloClient } from "@/lib/apollo-client"
import {
  GET_MASTERCLASS_BY_SLUG,
  GET_ALL_MASTERCLASS_SLUGS,
  GET_1_ON_1_MASTERCLASS_PAGE
} from "@/lib/queries"
import { Masterclass } from "@/types/product"
import { GetStaticPaths, GetStaticProps } from "next"
import { SEOHead } from "@/components/SEO/SEOHead"
import routes from "@/data/routes"

type MasterclassParams = {
  slug: string
}

export const getStaticPaths: GetStaticPaths<MasterclassParams> = async () => {
  try {
    const result = await apolloClient.query({
      query: GET_ALL_MASTERCLASS_SLUGS
    })

    const masterclasses = result.data?.masterclasses || []

    const paths = masterclasses
      .filter((item: Pick<Masterclass, "slug">) => item.slug)
      .map((item: Pick<Masterclass, "slug">) => ({
        params: { slug: item.slug }
      }))

    return {
      paths,
      fallback: false
    }
  } catch (err) {
    console.error("Error fetching masterclass slugs", err)
    return { paths: [], fallback: false }
  }
}

type MasterclassProps = {
  masterclass: Masterclass
  allMasterclasses: Masterclass[]
}

export const getStaticProps: GetStaticProps<MasterclassProps, MasterclassParams> = async (context) => {
  const slug = context.params?.slug

  if (!slug || typeof slug !== "string") {
    return { notFound: true }
  }

  try {
    const result = await apolloClient.query({
      query: GET_MASTERCLASS_BY_SLUG,
      variables: { slug }
    })
    const masterclassData = result.data?.masterclasses?.[0]

    const pageResult = await apolloClient.query({
      query: GET_1_ON_1_MASTERCLASS_PAGE
    })
    const allMasterclasses = pageResult.data?.landingPage?.masterclasses ?? []

    if (!masterclassData) {
      console.warn(`No data found for slug: ${slug}`)
      return {
        notFound: true // This shows a 404 page instead of crashing the build
      }
    }

    return {
      props: {
        masterclass: masterclassData,
        allMasterclasses
      }
    }
  } catch (err: any) {
    if (err.networkError?.statusCode === 429) {
      console.warn(`Rate limit hit for slug ${slug}. Skipping.`)
      return { notFound: true }
    }
    throw err
  }
}

const BASE_URL = "https://noism-academy.com"

export default function MasterclassSlugPage({ masterclass, allMasterclasses }: MasterclassProps) {
  const description =
    masterclass.subtitle ||
    "1-on-1 private masterclass tailored to your skills, goals and creative direction."

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: masterclass.title,
    description,
    image: masterclass.cover?.url ?? masterclass.thumbnail?.url,
    url: `${BASE_URL}/1-on-1-masterclass/${masterclass.slug}`,
    provider: {
      "@type": "Organization",
      name: "NOISM Academy",
      url: BASE_URL
    }
  }

  return (
    <>
      <SEOHead
        title={masterclass.title}
        description={description}
        type="course"
        image={masterclass.cover?.url ?? masterclass.thumbnail?.url}
        url={`${routes.masterclass}/${masterclass.slug}`}
        jsonLd={jsonLd}
      />
      <MasterclassTemplate masterclass={masterclass} allMasterclasses={allMasterclasses} />
    </>
  )
}
