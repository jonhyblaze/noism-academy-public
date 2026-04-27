import { Asset, Carousel } from "./media"
import { Course, Currency, Masterclass, PriceState, Workshop } from "./product"
type PurchaseState = "purchased" | "pending" | "refunded" | "cancelled"

type Button = {
  __typename: "Button"
  title: string
  url?: string
  slug?: string
  email?: string
}

export type List = {
  __typename: "List"
  id: string
  title: string
  label?: string
  subtitle?: string
  body?: string[]
  slug?: string
  payload?: any
  listItem: ListItem[]
  cover?: Asset
  button?: Button
  subLists?: List[]
}

export type ListItem = {
  __typename: "ListItem"
  id: string
  title: string
  body?: string
  url?: string
  subList?: ListItem[]
  media?: Asset
  button?: Button
}

export type Event = {
  __typename: "Event"
  id: string
  title: string
  price: number
  currency: Currency
  priceState: PriceState
  location: string
  time: string
  dates: Date[]
}

export type Teacher = {
  __typename: "Teacher"
  id: string
  name: string
  bio: string
  photo: Asset
  label?: string
  title?: string
  altTitle?: string
  altBio?: string
  altPhoto?: Asset
  instagramUrl?: string
  facebookUrl?: string
  websiteUrl?: string
}

export type Graduate = {
  __typename: "Graduate"
  id: string
  firstName: string
  lastName: string
  testimonials: string
  salon: string
  instagramUrl: string
  photo: Asset
}

export type LandingPage = {
  sections?: any []
  hero?: List
  about?: List
  workshops?: Workshop[]
  masterclasses?: Masterclass[]
  carousel?: Carousel
  graduates?: Graduate[]
  teacher?: Teacher
  faq?: FAQModel
  showcase?: List
  bulletList?: List
  doubleBulletList?: List[]
  cta?: List
  featuredProduct?: List
}

export type CTA = {
  __typename: "CallToAction"
  id: string
  title: string
  type?: "default" | "fancy"
  role?: "book" | "schedule" | "scrollTo" | "signUp" | "info"
  body?: string
  button: string
  btn?: Button
}

export type QA = {
  __typename: "Qa"
  id: string
  question: string
  answer: string
}

export type FAQModel = {
  __typename: "Faq"
  id: string
  title?: string
  [key: string]: QA[] | string | undefined
}

export type Member = {
  id: string
  clerkId: string
  email: string
  courses: Course[]
  purchaseHistory: Purchase[]
}

type Purchase = {
  transactionId: string
  member: Member
  state: PurchaseState
  course: Course
  amount: number
  currency: string
}
