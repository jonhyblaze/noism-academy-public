import { useState, useEffect } from "react"
import { format } from "date-fns"

export const useCourseProgress = (productId: string, lessons: number) => {
  const [isClientSide, setIsClientSide] = useState(false)
  const [completedLessons, setCompletedLessons] = useState([])
  const [completedAt, setCompletedAt] = useState<string | null>(null)

  const courseProgress = Math.floor((completedLessons.length / lessons) * 100)

  useEffect(() => {
    setIsClientSide(true)
    if (isClientSide) {
      const savedCompletedLessons = JSON.parse(localStorage.getItem(`course_${productId}_completedLessons`) || "[]")
      const savedCompletedAt = localStorage.getItem(`course_${productId}_completedAt`)
      setCompletedLessons(savedCompletedLessons)
      setCompletedAt(savedCompletedAt)
    }
  }, [productId, isClientSide])

  const getCompletionStatus = () => {
    if (lessons === completedLessons.length && completedAt) {
      return format(new Date(completedAt), "MMM do, yyyy")
    }
    return null
  }

  return {
    courseProgress,
    getCompletionStatus
  }
}
