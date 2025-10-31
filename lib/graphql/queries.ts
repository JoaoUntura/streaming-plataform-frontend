import { gql } from "@apollo/client"

export const GET_COURSES = gql`
  query GetCourses {
    courses {
      externalId
      title
      thumbNailId
      description
      videoList {
        externalId
        manifestId
        thumbNailId
        title
      }
    }
  }
`
export const GET_USER = gql`
  query userApp {
    userApp {
      name
      email
      picture
    }
  }
`
export const GET_USER_COURSES = gql`
  query userApp {
    userApp {
      name
      email
      picture
      courses{
        externalId
        title
        thumbNailId
        description
        videoList{
            externalId
        manifestId
        thumbNailId
        title
        }
      }
    }
  }
`
