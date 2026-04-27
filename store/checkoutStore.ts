import { create } from "zustand"
import { persist, devtools } from "zustand/middleware"
import { loadStripe } from "@stripe/stripe-js"
import type { Course } from "@/types/product"
import type { NextRouter } from "next/router"

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export type PricingSelection = {
  id: string
  userId?: string
  title: string
  prices: number[]
  selectedTierName?: string
}

type CheckoutStore = {
  pricingSelection?: PricingSelection | null
  checkoutCourse: Course | null
  purchasedCourses: Course[] // Used on /dashboard index page
  purchasedCoursesMeta: Pick<Course, "id" | "slug">[] // Used on /checkout index page cutom hook
  isPurchased: boolean
  paymentError: boolean
  checkoutError: any
  checkoutLoading: boolean

  setCheckoutError: (error: any) => void
  setIsPurchased: (prev: boolean) => void

  actions: {
    clearPricingSelection: () => void
    clearCheckoutCourse: () => void
    clearCheckoutState: () => void
  }

  asyncActions: {
    setPricingSelection: (course: PricingSelection) => Promise<void>
    fetchCourseDetails: (courseId: string) => Promise<void>
    fetchMemberCoursesMeta: (clerkId: string, courseId: string) => void
    fetchAllMemberCourses: (clerkId: string) => void
    handleStripeCheckout: (event: any, userId: string) => Promise<void>
    handleAddFreeCourse: (event: any, userId: string, router: NextRouter) => Promise<void>
  }
}

export const useCheckoutStore = create<CheckoutStore>()(
  devtools(
    persist(
      (set, get) => ({
        //<------------------------->
        //           STATE
        // <------------------------->
        pricingSelection: null,
        checkoutCourse: null,
        purchasedCourses: [],
        purchasedCoursesMeta: [],
        isPurchased: false,
        paymentError: false,
        checkoutError: null,
        checkoutLoading: false,

        //<------------------------->
        //           SETTERS
        // <------------------------->
        setCheckoutError: (error) => {
          // Ensure the error is a string or a serializable object
          const message = typeof error === "string" ? error : JSON.stringify(error)
          set((state) => ({ ...state, checkoutError: message }))
        },

        setIsPurchased: (prev) => set((state) => ({ ...state, isPurchased: !prev })),

        //<------------------------->
        //           ACTIONS
        // <------------------------->
        actions: {
          clearPricingSelection: () =>
            set((state) => ({
              ...state,
              pricingSelection: null
            })),

          clearCheckoutCourse: () =>
            set((state) => ({
              ...state,
              checkoutCourse: null
            })),

          clearCheckoutState: () =>
            set((state) => ({
              ...state,
              isPurchased: false,
              checkoutLoading: false,
              paymentError: false,
              checkoutError: null
            }))
        },
        //<------------------------->
        //           ASYNC ACTIONS
        // <------------------------->
        asyncActions: {
          setPricingSelection: async (pricing) => {
            set((state) => ({ ...state, pricingSelection: pricing }))
            await get().asyncActions.fetchCourseDetails(pricing.id)
          },

          fetchCourseDetails: async (courseId) => {
            try {
              const res = await fetch(`/api/get-course?courseId=${courseId}`)
              const data = await res.json()
              set((state) => ({ ...state, checkoutCourse: data.course }))
            } catch (error) {
              console.error("Failed to fetch course details:", error)
            }
          },

          // This action used on checkout page for quick check whether or not member already owns the course
          fetchMemberCoursesMeta: async (clerkId, courseId) => {
            if (!clerkId || !courseId) {
              console.warn("fetchMemberCourses called without clerkId or courseId")
              return
            }

            try {
              const params = new URLSearchParams({
                clerkId,
                courseId
              })
              const res = await fetch(`/api/get-member-courses-meta?${params.toString()}`, {
                cache: "no-store"
              })

              if (!res.ok) {
                if (res.status === 404) {
                  console.info("No courses metadata found for member. This might be expected.")
                  set((state) => ({ ...state, purchasedCoursesMeta: [] }))
                  return
                } else {
                  throw new Error(`HTTP error! status: ${res.status}`)
                }
              }

              const data = await res.json()

              set((state) => ({ ...state, purchasedCoursesMeta: data?.courses || [] }))
            } catch (error) {
              console.error("Unexpected error fetching member courses:", error)
            }
          },

          // This action used in dashboard to fetch all courses short information to render a card for each in course list
          fetchAllMemberCourses: async (clerkId) => {
            if (!clerkId) {
              console.warn("fetchMemberCourses called without clerkId")
              return
            }
            try {
              const res = await fetch(`/api/get-all-member-courses?clerkId=${clerkId}`, {
                cache: "no-store"
              })

              if (!res.ok) {
                if (res.status === 404) {
                  console.info("No courses found for member. This might be expected.")
                  set((state) => ({ ...state, purchasedCourses: [] }))
                  return
                } else {
                  throw new Error(`HTTP error! status: ${res.status}`)
                }
              }

              const data = await res.json()

              set((state) => ({ ...state, purchasedCourses: data?.courses || [] }))
            } catch (error) {
              console.error("Unexpected error fetching member courses:", error)
            }
          },

          // <------------------------->
          //      STRIPE CHECKOUT
          // <------------------------->
          handleStripeCheckout: async (event, userId) => {
            // Get the checkout course directly from the current state
            if (event?.preventDefault) event.preventDefault()

            const { checkoutCourse, pricingSelection } = get()

            if (!userId) {
              return set({ checkoutError: "Please log in to continue" })
            }

            if (!checkoutCourse) {
              return set({ checkoutError: "Course not loaded" })
            }

            if (!pricingSelection) {
              return set({ checkoutError: "Please select a pricing tier" })
            }

            set({ checkoutLoading: true, checkoutError: null })

            try {
              const stripe = await stripePromise

              if (!stripe) {
                throw new Error("Stripe failed to initialize")
              }

              // Use selected tier price if available (from tiered pricing), otherwise fall back to course price
              const resolvers = {
                selected: () => pricingSelection?.prices?.[0],
                sale: () =>
                  checkoutCourse.priceState === "sale" ? checkoutCourse?.onSalePrices?.[0] : undefined,
                regular: () => checkoutCourse.prices?.[0]
              }

              const actualPrice = resolvers.selected() ?? resolvers.sale() ?? resolvers.regular()

              const checkoutData = {
                price: actualPrice,
                courseId: checkoutCourse.id,
                currency: checkoutCourse.currency,
                title: checkoutCourse.title,
                userId,
                imageUrl: checkoutCourse.thumbnail?.url,
                tierName: pricingSelection?.selectedTierName
              }

              const res = await fetch("/api/create-checkout-session", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(checkoutData)
              })

              const data = await res.json()

              if (!res.ok) throw new Error(data?.error || "Checkout failed")

              // Log before redirect
              console.log("Redirecting to checkout with sessionId:", data.sessionId)

              const { error } = await stripe.redirectToCheckout({
                sessionId: data.sessionId
              })
              if (error) throw new Error(error.message)
            } catch (err) {
              const error = err instanceof Error ? err : new Error("An unknown error occurred")
              console.error("Checkout Error:", error)
              set({ checkoutError: error.message || "Stripe: Something went wrong" })
            } finally {
              set({ checkoutLoading: false })
            }
          },

          // <------------------------->
          //    FREE COURSE PURCHASE
          // <------------------------->

          handleAddFreeCourse: async (event, userId, router) => {
            if (event?.preventDefault) event.preventDefault()

            const { checkoutCourse } = get()

            if (!checkoutCourse?.id) return set({ checkoutError: "Course data is missing" })

            if (!userId) return set({ checkoutError: "Please log in to continue" })

            set({
              checkoutLoading: true,
              checkoutError: null
            })

            try {
              const res = await fetch("/api/add-free-course", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  userId,
                  checkoutCourse
                })
              })

              if (!res.ok) {
                const { error } = await res.json().catch(() => ({ error: "Unknown server error" }))
                throw new Error(error || "Failed to add free course")
              }

              set({ isPurchased: true })

              router.push(`/checkout?id=${checkoutCourse?.id}&success=true`)
            } catch (err) {
              const error = err instanceof Error ? err.message : "Unexpected free checkout error"
              console.error("Free checkout error:", error)
              set({
                checkoutError: error,
                checkoutLoading: false
              })
              return
            } finally {
              set({ checkoutLoading: false })
            }
          }
        }
      }),
      {
        name: "noism-academy-storage",
        partialize: (state) => ({
          pricingSelection: state.pricingSelection,
          checkoutCourse: state.checkoutCourse,
          purchasedCourses: state.purchasedCourses,
          isPurchased: state.isPurchased,
          paymentError: state.paymentError,
          checkoutError: state.checkoutError,
          checkoutLoading: state.checkoutLoading
        })
      }
    )
  )
)
