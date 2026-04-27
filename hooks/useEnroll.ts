import { useState } from "react"
import { useAuth } from "@clerk/nextjs"
import { useRouter } from "next/router"
import { useLazyQuery } from "@apollo/client"
import { useCheckoutStore } from "@/store/checkoutStore"
import { CHECK_ENROLLMENT } from "@/lib/queries"

type EnrollmentData = {
  member: {
    coursesEnrolled: { id: string }[]
  } | null
}

type EnrollmentVars = {
  userId: string
  courseId: string
}

type EnrollData = {
  courseId: string
  title: string
  prices: number[]
  selectedTierName?: string
}

export function useEnroll() {
  const { isSignedIn, userId } = useAuth()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const setPricingSelection = useCheckoutStore((state) => state.asyncActions.setPricingSelection)

  // Lazy query: Runs only when triggered
  const [checkEnrollment] = useLazyQuery<EnrollmentData, EnrollmentVars>(CHECK_ENROLLMENT)

  const handleEnroll = async ({ courseId, title, prices, selectedTierName }: EnrollData) => {
    // Check if prices array exists and has at least one element, and if that element is a valid number.
    const hasValidPrice = Array.isArray(prices) && prices.length > 0 && !Number.isNaN(prices[0]);

    if (!courseId || !title || !hasValidPrice) {
      console.error(
        `Missing one of required parameters for handleEnroll – courseId: ${courseId}, title: ${title}, prices: ${prices}`
      )
      return
    }

    if (!isSignedIn) {
      setIsLoading(false) // Reset loading state before redirect

      // Store course in Zustand
      setPricingSelection({ id: courseId, title, prices: prices, selectedTierName })

      // Redirect to sign-in with checkout redirect
      const redirectUrl = `/checkout?id=${courseId}`
      router.push(`/sign-in?redirectUrl=${encodeURIComponent(redirectUrl)}`)
      return
    }

    // console.log("Handling enrollment", { id: courseId, userId, title, prices })
    setPricingSelection({ id: courseId, userId, title, prices: prices, selectedTierName })

    setIsLoading(true) // Set loading state before async call

    try {
      // console.log("Checking enrollment for", { userId, courseId })
      const { data: enrollmentData } = await checkEnrollment({
        variables: { userId, courseId }
      })
      // console.log("Enrollment query response:", enrollmentData)

      if (enrollmentData?.member?.coursesEnrolled?.some((course) => course.id === courseId)) {
        alert("You already own this course!")
        setIsLoading(false)
        return
      }

      router.push(`/checkout?id=${courseId}`)
    } catch (error) {
      console.error("Error checking enrollment:", error)
    } finally {
      setIsLoading(false)
    }
  }

  return { handleEnroll, isLoading, isSignedIn }
}
