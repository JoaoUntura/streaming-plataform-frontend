export interface Video {
  externalId: string
  manifestId: string
  thumbNailId: string
  title: string
  videoReviewList: VideoReview[]
}

export interface Course {
  externalId: string
  description:string
  title: string
  thumbNailId: string
  videoList: Video[]

}


export interface VideoReview{
  externalId:string
  userApp:UserApp
  viewer: string
  comment: string
  rating: number

}


export interface VideoReviewConnection {
  videosReviews: VideoReview[]
  endCursor: number
  hasNextPage: boolean
}

export interface  UserApp{
  externalId :string
  name:string
  email:string
  picture:string
  courses:Course[]

}

export interface VideoReviewInput {

  viewer: string
  comment: string
  rating: number
  videoExternalId: string

}

export interface Cursor{
  first: number,
  after:number
}