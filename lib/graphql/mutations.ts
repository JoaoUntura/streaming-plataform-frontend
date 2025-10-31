import { gql } from "@apollo/client"

export const createVideoReview = gql`
mutation createVideoReview($videoReview: VideoReviewInput!) {
  createVideoReview(input: $videoReview) {
      externalId
      viewer
      comment
      rating
      userApp{
        name
        externalId
        picture
      }
  }
}
`


