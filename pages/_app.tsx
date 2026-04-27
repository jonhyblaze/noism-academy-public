import "@/styles/globals.css"
import Head from "next/head"
import Footer from "@/components/layout/Footer"
import Header from "@/components/layout/Header"
import { Analytics } from "@vercel/analytics/next"
import { ClerkProvider } from "@clerk/nextjs"
import { ApolloProvider } from "@apollo/client"
import { apolloClient } from "@/lib/apollo-client"
import { useBackground } from "@/hooks/useBackground"
import { useDisableSpaceScroll } from "@/hooks/useDisableSpaceScroll"
import type { AppProps } from "next/app"
import type { ReactNode } from "react"

export default function MyApp({ Component, pageProps }: AppProps) {
  useBackground()
  useDisableSpaceScroll()

  return (
    <>
      <ClerkProvider {...pageProps}>
        <ApolloProvider client={apolloClient}>
          <Head>
            <meta
              name="viewport"
              content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0"
            />
          </Head>
          <Analytics mode="production"/>
          <AppWrapper>
            <Header />
            <Component {...pageProps} />
            <Footer />
          </AppWrapper>
        </ApolloProvider>
      </ClerkProvider>
    </>
  )
}

const AppWrapper = ({ children }: { children: ReactNode, className?: string }) => {
  return (
    <div className="min-h-screen flex flex-col" id="app-wrapper">
      {children}
    </div>
  )
}
