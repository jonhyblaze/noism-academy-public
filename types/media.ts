export type MediaType = "youtube" | "instagram" | "video" | "image"

export type MediaItem = {
  url: string
  mimeType: MimeType
}

export type MimeType = "image/webp" | "video/mp4" | "image/jpeg"

export type Asset = {
  __typename: "Asset"
  mimeType: MimeType
  id: string
  url: string
}

export type Video = {
  __typename: "Video"
  id: string
  title: string
  url: string
  videoType: "courseVideo" | "backgroundVideo" | "introVideo"
  videoUrl: string
  videoFile: Asset
  thumbnail: Asset
  duration: number
}

export type Carousel = {
  __typename: "Carousel"
  id: string
  title: string
  media: Asset[]
}
