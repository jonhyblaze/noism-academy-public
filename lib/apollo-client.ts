import { ApolloClient, InMemoryCache, HttpLink, ApolloError, from } from "@apollo/client"
import { RetryLink } from "@apollo/client/link/retry"

const retryLink = new RetryLink({
  delay: {
    initial: 300,
    max: Infinity,
    jitter: true
  },
  attempts: {
    max: 5,
    retryIf: (error, _operation) => {
      // Retry ONLY if it is a network error and specifically a 429 (Rate Limit)
      const isRateLimit = error.statusCode === 429 || error.networkError?.statusCode === 429
      if (isRateLimit) {
        console.warn("Rate limit hit. Retrying...")
        return true
      }
      return false
    }
  }
})

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_HYGRAPH_API_URL,
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_HYGRAPH_API_TOKEN}`
  }
})

const apolloClient = new ApolloClient({
  link: from([retryLink, httpLink]),
  cache: new InMemoryCache({
    addTypename: true,
    resultCaching: false,
    typePolicies: {
      Query: {
        fields: {
          member: {
            keyArgs: ["clerkId"] // unique per user
          }
        }
      },
      Member: {
        fields: {
          courses: {
            keyArgs: ["where"], // treat each filter as unique
            merge(_existing, incoming) {
              return incoming // no cross-contamination
            }
          }
        }
      }
    }
  }),

  devtools: {
    enabled: true
  }
})

export { apolloClient, ApolloError }
