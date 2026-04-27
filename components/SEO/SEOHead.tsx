// components/SEO/SEOHead.tsx
import Head from "next/head"
import { useRouter } from "next/router"
import { ReactNode } from "react"

const BASE_URL = "https://noism-academy.com"
const SITE_NAME = "NOISM Academy"

type SEOHeadProps = {
  title?: string
  description?: string
  /** Absolute URL of an image (OG/Twitter) */
  image?: string
  /** e.g. "website" | "article" | "product" | "course" */
  type?: string
  /** Override canonical path. If not provided, router.asPath is used */
  url?: string
  /** If true → add noindex,nofollow */
  noIndex?: boolean
  /** Optional JSON-LD object */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
  /** Extra tags if needed */
  children?: ReactNode
}

export const SEOHead = ({
  title,
  description,
  image,
  type = "website",
  url,
  noIndex = false,
  jsonLd,
  children
}: SEOHeadProps) => {
  const router = useRouter()

  // Ensure we don’t end up with `//` or query strings in canonical
  const path = url ?? router.asPath.split("#")[0].split("?")[0]
  const canonicalUrl = path.startsWith("http") ? path : `${BASE_URL}${path === "/" ? "" : path}`

  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
  const metaDescription =
    description ??
    "NOISM Academy offers advanced education for hair artists: online courses, in-person group classes and 1-on-1 masterclasses."

  const ogImage = image ?? `${BASE_URL}/img/og-default.jpg` // create this later or change path

  const robotsContent = noIndex ? "noindex,nofollow" : "index,follow"

  const jsonLdArray = jsonLd == null ? [] : Array.isArray(jsonLd) ? jsonLd : [jsonLd]

  return (
    <Head>
      {/* Basic */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDescription} />
      <meta name="robots" content={robotsContent} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      {ogImage && <meta property="og:image" content={ogImage} />}

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta property="og:logo" content={`${BASE_URL}/android-chrome-512x512.png`} />
      {ogImage && <meta name="twitter:image" content={ogImage} />}

      {/* Optional structured data */}
      {jsonLdArray.map((block, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }}
        />
      ))}

      {children}
    </Head>
  )
}
