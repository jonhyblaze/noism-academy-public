import { gql } from "@apollo/client"

export const GET_COURSE_BY_ID = gql`
  query q($courseId: ID!) {
    course(where: { id: $courseId }) {
      id
      slug
      state
      productType
      productFormat
      createdAt
      updatedAt
      publishedAt
      title
      description
      overview
      duration
      level
      language
      priceState
      prices
      onSalePrices
      priceModel
      currency
      callToAction {
        id
        title
        body
        button
      }
      goals {
        id
        title
      }
      program {
        id
        title
        subList {
          id
          title
        }
      }
      programPdf {
        id
        url
      }
      thumbnail {
        id
        url
      }
      teacher {
        id
        name
        bio
        instagramUrl
        websiteUrl
        facebookUrl
        photo {
          id
          url
        }
      }
      priceList {
        id
        title
        subLists {
          id
          title
          subtitle
          label
          body
        }
      }
      introVideo {
        id
        url
        title
        videoType
        thumbnail {
          url
        }
        videoFile {
          url
        }
      }
      lessons {
        id
        title
        duration
        videosList {
          ... on Video {
            id
            title
            url
            videoUrl
            duration
            videoType
            videoFile {
              id
              url
            }
            thumbnail {
              id
              url
            }
          }
        }
      }
    }
  }
`

export const GET_COURSE_AND_ENROLLMENT = gql`
  query q($slug: String!, $clerkId: String!) {
    course(where: { slug: $slug }) {
      id
      slug
      state
      productType
      productFormat
      createdAt
      updatedAt
      publishedAt
      title
      description
      overview
      duration
      level
      language
      priceState
      prices
      onSalePrices
      priceModel
      currency
      callToAction {
        id
        title
        body
        button
      }
      goals {
        id
        title
      }
      program {
        id
        title
        subList {
          id
          title
        }
      }
      programPdf {
        id
        url
      }
      thumbnail {
        id
        url
      }
      teacher {
        id
        name
        bio
        instagramUrl
        websiteUrl
        facebookUrl
        photo {
          id
          url
        }
      }
      priceList {
        id
        title
        subLists {
          id
          title
          subtitle
          label
          body
        }
      }
      introVideo {
        id
        url
        title
        videoType
        thumbnail {
          url
        }
        videoFile {
          url
        }
      }
      lessons {
        id
        title
        duration
        videosList {
          ... on Video {
            id
            title
            url
            videoUrl
            duration
            videoType
            videoFile {
              id
              url
            }
            thumbnail {
              id
              url
            }
          }
        }
      }
    }
    member(where: { clerkId: $clerkId }) {
      id
      courses(where: { slug: $slug }) {
        id
      }
    }
  }
`

export const GET_ALL_MEMBER_COURSES = gql`
  query q($clerkId: String!) {
    member(where: { clerkId: $clerkId }) {
      id
      clerkId
      courses(orderBy: createdAt_DESC) {
        id
        slug
        state
        productType
        productFormat
        createdAt
        updatedAt
        publishedAt
        title
        description
        priceState
        currency
        duration
        level
        language
        thumbnail {
          id
          url
        }
        teacher {
          id
          name
          bio
          photo {
            id
            url
          }
        }
        lessons {
          id
          title
          duration
          videosList {
            id
            url
            videoFile {
              id
              url
            }
            thumbnail {
              id
              url
            }
          }
        }
      }
      purchaseHistory {
        id
        transactionId
      }
    }
  }
`

export const GET_MEMBER_COURSES_META = gql`
  query q($clerkId: String!, $courseId: ID!) {
    member(where: { clerkId: $clerkId }) {
      id
      clerkId
      courses(where: { id: $courseId }) {
        id
        slug
      }
    }
  }
`

export const CHECK_ENROLLMENT = gql`
  query q($userId: String!, $courseId: ID!) {
    member(where: { clerkId: $userId }) {
      id
      courses(where: { id: $courseId }) {
        id
      }
    }
  }
`

export const GET_MEMBER_BY_CLERK_ID = gql`
  query q($clerkId: String!) {
    member(where: { clerkId: $clerkId }) {
      id
      clerkId
      clerkEmail
    }
  }
`

export const CREATE_MEMBER = gql`
  mutation CreateMember($clerkId: String!, $clerkEmail: String) {
    createMember(data: { clerkId: $clerkId, clerkEmail: $clerkEmail }) {
      id
      clerkId
      clerkEmail
    }
  }
`

export const UPDATE_MEMBER = gql`
  mutation UpdateMember($clerkId: String!, $clerkEmail: String!) {
    updateMember(where: { clerkId: $clerkId }, data: { clerkEmail: $clerkEmail }) {
      id
      clerkId
      clerkEmail
    }
  }
`

export const PUBLISH_MEMBER = gql`
  mutation PublishMember($clerkId: String!) {
    publishMember(where: { clerkId: $clerkId }) {
      id
      clerkId
      clerkEmail
    }
  }
`

export const CREATE_PURCHASE = gql`
  mutation CreatePurchase(
    $clerkId: String!
    $courseId: ID!
    $transactionId: String!
    $amount: Float
    $currency: String
  ) {
    createPurchase(
      data: {
        transactionId: $transactionId
        amount: $amount
        currency: $currency
        member: { connect: { clerkId: $clerkId } }
        state: purchased
        course: { connect: { id: $courseId } }
      }
    ) {
      id
      transactionId
      amount
      currency
      state
      member {
        id
        clerkId
      }
      course {
        id
      }
    }
  }
`

export const PUBLISH_PURCHASE = gql`
  mutation PublishPurchase($id: ID!) {
    publishPurchase(where: { id: $id }, to: PUBLISHED) {
      id
    }
  }
`

export const UPDATE_MEMBER_PURCHASES = gql`
  mutation UpdateMember($clerkId: String!, $courseId: ID!, $purchaseId: ID!) {
    updateMember(
      where: { clerkId: $clerkId }
      data: {
        courses: { connect: { where: { id: $courseId } } }
        purchaseHistory: { connect: { where: { id: $purchaseId } } }
      }
    ) {
      id
      courses {
        id
      }
      purchaseHistory {
        id
      }
    }
    publishMember(where: { clerkId: $clerkId }) {
      id
    }
  }
`

export const GET_WORKSHOPS_PAGE = gql`
  query q {
    landingPage(where: { pageName: "workshops" }, stage: PUBLISHED) {
      id
      pageName
      workshops {
        id
        createdAt
        title
        subtitle
        slug
        duration
        price
        priceState
        currency
        productFormat
        productType
        cover {
          id
          url
          mimeType
        }
        thumbnail {
          id
          url
          mimeType
        }
      }
      carousel {
        id
        title
        media {
          id
          url
          mimeType
        }
      }
      graduates {
        id
        firstName
        lastName
        testimonials
        salon
        instagramUrl
        photo {
          id
          url
        }
      }
      teacher {
        id
        name
        altTitle
        altBio
        altPhoto {
          url
        }
      }
      faq {
        id
        workshopsFaq {
          id
          question
          answer
        }
      }
    }
  }
`

export const GET_1_ON_1_MASTERCLASS_PAGE = gql`
  query q {
    landingPage(where: { pageName: "1-on-1-masterclass" }) {
      id
      pageName
      sections
      hero {
        id
        title
        label
        subtitle
        button {
          id
          title
          slug
        }
      }
      about {
        id
        title
        body
        cover {
          id
          url
        }
      }
      showcase {
        id
        title
        payload
        listItem {
          id
          title
          body
          media {
            url
          }
        }
      }
      masterclasses {
        id
        title
        subtitle
        slug
        duration
        priceState
        productFormat
        productType
        thumbnail {
          id
          url
          mimeType
        }
      }
      bulletList {
        id
        title
        listItem {
          id
          title
        }
        cover {
          id
          url
        }
      }
      doubleBulletList {
        id
        title
        listItem {
          id
          title
        }
      }
      cta {
        id
        title
        body
        listItem {
          id
          title
        }
        button {
          id
          title
          slug
        }
      }
      featuredProduct {
        id
        title
        subtitle
        body
        cover {
          id
          url
          mimeType
        }
        button {
          id
          title
          slug
        }
      }
      teacher {
        id
        name
        bio
        title
        label
        photo {
          id
          url
        }
        instagramUrl
        websiteUrl
        facebookUrl
      }

      faq {
        id
        masterclassFaq {
          id
          question
          answer
        }
      }
    }
  }
`

export const GET_PUBLIC_COURSES = gql`
  query q {
    courses(orderBy: createdAt_DESC) {
      id
      slug
      state
      productType
      productFormat
      createdAt
      updatedAt
      publishedAt
      title
      description
      level
      language
      duration
      currency
      prices
      onSalePrices
      priceState
      thumbnail {
        id
        url
      }
      priceList {
        id
        title
        subLists {
          id
          title
          subtitle
          label
          body
        }
      }
      teacher {
        id
        name
        bio
        photo {
          id
          url
        }
      }
    }

    faqs {
      title
      coursesFaq {
        id
        question
        answer
      }
    }
  }
`

export const GET_COURSE_BY_SLUG = gql`
  query q($slug: String!) {
    course(where: { slug: $slug }) {
      id
      slug
      state
      productType
      productFormat
      createdAt
      updatedAt
      publishedAt
      title
      description
      overview
      duration
      level
      language
      priceState
      prices
      onSalePrices
      priceModel
      currency
      callToAction {
        id
        title
        body
        button
      }
      goals {
        id
        title
      }
      program {
        id
        title
        subList {
          id
          title
        }
      }
      programPdf {
        id
        url
      }
      thumbnail {
        id
        url
      }
      teacher {
        id
        name
        bio
        instagramUrl
        websiteUrl
        facebookUrl
        photo {
          id
          url
        }
      }
      priceList {
        id
        title
        subLists {
          id
          title
          subtitle
          label
          body
        }
      }
      introVideo {
        id
        url
        title
        videoType
        thumbnail {
          url
        }
        videoFile {
          url
        }
      }
      lessons {
        id
        title
        duration
        videosList {
          ... on Video {
            id
            title
            url
            videoUrl
            duration
            videoType
            videoFile {
              id
              url
            }
            thumbnail {
              id
              url
            }
          }
        }
      }
    }
  }
`

export const GET_WORKSHOP_BY_SLUG = gql`
  query q($slug: String) {
    workshops(where: { slug: $slug }) {
      id
      title
      subtitle
      slug
      curriculum {
        id
        title
        subtitle
        listItem {
          id
          title
          subList {
            id
            title
          }
        }
      }
      events {
        id
        price
        priceState
        currency
        location
        dates
        time
      }
      teacher {
        id
        name
        bio
        title
        label
        photo {
          id
          url
        }
        instagramUrl
        websiteUrl
        facebookUrl
      }
      faq {
        id
        question
        answer
      }
    }
  }
`

export const GET_MASTERCLASS_BY_SLUG = gql`
  query q($slug: String) {
    masterclasses(where: { slug: $slug }) {
      id
      title
      subtitle
      slug
      cover {
        id
        url
      }
      productType
      productFormat
      prices
      currency
      priceState
      duration
      about {
        id
        title
        body
        cover {
          id
          url
        }
      }
      curriculum {
        id
        title
        label
        subtitle
        listItem {
          id
          title
          subList {
            id
            title
          }
        }
      }
      target {
        id
        title
        subtitle
        label
        body
      }
      takeaways {
        id
        title
        body
      }
      pricing {
        id
        title
        subtitle
        body
        button {
          id
          title
        }
        subLists {
          id
          title
          label
          subtitle
          body
          button {
            id
            title
          }
        }
      }
      flow {
        id
        title
        listItem {
          id
          title
          body
        }
      }
      teacher {
        id
        name
        bio
        title
        label
        photo {
          id
          url
        }
        instagramUrl
        websiteUrl
        facebookUrl
      }
    }
  }
`

export const GET_ALL_MASTERCLASS_SLUGS = gql`
  query q {
    masterclasses {
      id
      slug
    }
  }
`

export const GET_ALL_WORKSHOPS_SLUGS = gql`
  query q {
    workshops {
      id
      slug
    }
  }
`

export const GET_COURSES_META = gql`
  query q {
    courses {
      id
      slug
      updatedAt
      createdAt
      thumbnail {
        url
      }
      title
    }
  }
`

export const GET_COURSES_LIST = gql`
  query q {
    courses {
      id
      title
      slug
      language
      level
      productType
      productFormat
      description
      updatedAt
      createdAt
      thumbnail {
        url
      }
    }
  }
`
