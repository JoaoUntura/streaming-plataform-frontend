import { ApolloClient, InMemoryCache, HttpLink } from "@apollo/client"

const httpLink = new HttpLink({
  uri: process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT || "http://localhost:8080/graphql",
  credentials: "include", 
  fetchOptions: {
    credentials: "include", 
  },
})

export const apolloClient = new ApolloClient({
  link: httpLink,
  
  cache: new InMemoryCache({
    typePolicies: {
      Query: {
        fields: {
          getVideoReviews: {
            keyArgs: ["videoId"],
            merge(existing = { videosReviews: [] }, incoming) {
              return {
                ...incoming,
                videosReviews: [
                  ...(existing.videosReviews || []),
                  ...(incoming.videosReviews || []),
                ],
              };
            },
          },
        },
      },
    },
  }),
  
})

