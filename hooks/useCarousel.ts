import { useState, useCallback } from "react"

export function useCarousel(totalSlides: number) {
  const [currentIndex, setCurrentIndex] = useState(0)

  const next = useCallback(() => {
    setCurrentIndex((current) => (current + 1) % totalSlides)
  }, [totalSlides])

  const previous = useCallback(() => {
    setCurrentIndex((current) => (current - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  const goToSlide = useCallback((index: number) => {
    setCurrentIndex(index)
  }, [])

  return {
    currentIndex,
    next,
    previous,
    goToSlide
  }
}
