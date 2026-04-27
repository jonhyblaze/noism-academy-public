import CheckoutForm from "@/components/Checkout/CheckoutForm"
import { LoadingUI, CheckoutFeedback } from "@/components/Checkout/ChekoutElements"
import { useCheckoutStore } from "@/store/checkoutStore"
import { useEffect, useState } from "react"
import { useAuth } from "@clerk/nextjs"
import { useSearchParams } from "next/navigation"
import type { Course } from "@/types/product"

type CheckoutView =
  | { status: "introLoading" }
  | { status: "notFound" }
  | { status: "error" }
  | { status: "success"; slug: string }
  | { status: "alreadyPurchased"; slug: string }
  | { status: "checkout"; course: Course; userId: string }

type CheckoutStateMachine = {
  view: CheckoutView
  checkoutLoading: boolean
  setCheckoutError: (err: unknown) => void
  clearCheckoutState: () => void
}

function useCheckoutStateMachine(): CheckoutStateMachine {
  const searchParams = useSearchParams()
  const courseIdFromUrl = searchParams.get("id")
  const { userId } = useAuth()

  const fetchCourseDetails = useCheckoutStore((s) => s.asyncActions.fetchCourseDetails)
  const checkoutCourse = useCheckoutStore((s) => s.checkoutCourse)
  const purchasedCoursesMeta = useCheckoutStore((s) => s.purchasedCoursesMeta)
  const checkoutError = useCheckoutStore((s) => s.checkoutError)
  const checkoutLoading = useCheckoutStore((s) => s.checkoutLoading)
  const setCheckoutError = useCheckoutStore((s) => s.setCheckoutError)

  const fetchMemberCoursesMeta = useCheckoutStore((s) => s.asyncActions.fetchMemberCoursesMeta)
  const clearCheckoutState = useCheckoutStore((s) => s.actions.clearCheckoutState)

  const [introLoading, setIntroLoading] = useState(true)

  // UI spinner delay for better UI/UX
  useEffect(() => {
    const id = setTimeout(() => {
      setIntroLoading(false)
    }, 1000)
    return () => clearTimeout(id)
  }, [])

  useEffect(() => {
    if (courseIdFromUrl) {
      fetchCourseDetails(courseIdFromUrl)
    }
  }, [courseIdFromUrl, fetchCourseDetails])

  useEffect(() => {
    if (userId && checkoutCourse?.id) {
      fetchMemberCoursesMeta(userId, checkoutCourse?.id)
    }
  }, [fetchMemberCoursesMeta, userId, checkoutCourse?.id])

  const successParam = searchParams.get("success")
  const cancelParam = searchParams.get("cancel")

  const hasSuccess = !!successParam
  const hasCancel = !!cancelParam

  useEffect(() => {
    if (hasCancel) {
      clearCheckoutState()
    }
  }, [hasCancel, clearCheckoutState])

  const alreadyPurchased = purchasedCoursesMeta.length > 0

  // IIFE used here
  const view: CheckoutView = (() => {
    if (introLoading) return { status: "introLoading" }
    if (!checkoutCourse) return { status: "notFound" }
    if (checkoutError) return { status: "error" }

    if (hasSuccess) {
      return { status: "success", slug: checkoutCourse.slug }
    }

    if (alreadyPurchased) {
      return { status: "alreadyPurchased", slug: checkoutCourse.slug }
    }

    return {
      status: "checkout",
      course: checkoutCourse,
      userId: userId as string
    }
  })()

  return {
    view,
    checkoutLoading,
    setCheckoutError,
    clearCheckoutState
  }
}

export default function CheckoutPage() {
  const { view, checkoutLoading, setCheckoutError, clearCheckoutState } = useCheckoutStateMachine()

  function renderPage() {
    if (view.status === "checkout") {
      return (
        <CheckoutForm checkoutCourse={view.course} userId={view.userId} checkoutLoading={checkoutLoading} />
      )
    }

    // Define slug safely based on specific states
    const slug = view.status === "success" || view.status === "alreadyPurchased" ? view.slug : undefined

    return (
      <CheckoutFeedback
        variation={view.status as "notFound" | "error" | "success" | "alreadyPurchased"}
        slug={slug}
        setCheckoutError={setCheckoutError}
        clearCheckoutState={clearCheckoutState}
      />
    )
  }

  if (view.status === "introLoading") {
    return (
      <main className="grid place-items-center pb-40" style={{ flexGrow: 1 }}>
        <LoadingUI />
      </main>
    )
  }

  return (
    <main className="bg-wild-sand-50 h-full grow">
      <section className="px-5 md:px-8 lg:px-10 xl:px-28 max-w-[1760px] 2xl:mx-auto">
        {renderPage()}
      </section>
    </main>
  )
}
