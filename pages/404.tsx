import Link from "next/link"
import { SEOHead } from "@/components/SEO/SEOHead"
import { NextPage } from "next"

const NotFoundPage: NextPage = () => {
  return (
    <>
      <SEOHead
        title="Page not found"
        description="The page you’re looking for doesn’t exist. Explore NOISM Academy courses and group classes instead."
        url="/404"
        noIndex
      />
      <div
        style={{
          color: "black",
          height: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "sans-serif"
        }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>404</h1>
          <span style={{ borderLeft: "1px solid gray", height: "1.5rem" }}></span>
          <p>This page could not be found.</p>
        </div>

        <Link href="/">
          <button
            style={{
              marginTop: "2rem",
              backgroundColor: "#fff",
              color: "#000",
              border: "none",
              padding: "0.5rem 1rem",
              cursor: "pointer",
              fontWeight: "bold",
              borderRadius: "4px"
            }}>
            To Homepage
          </button>
        </Link>
      </div>
    </>
  )
}

export default NotFoundPage
