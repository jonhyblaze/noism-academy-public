import { useEffect } from "react"

export const useBodyScrollLock = (isOpen: boolean) => {
  useEffect(() => {
    if (typeof document !== "undefined") {
      const body = document.querySelector("body")
      if (body) {
        body.style.overflow = isOpen ? "hidden" : "auto"
        return () => {
          body.style.overflow = "auto"
        }
      }
    }
    return undefined
  }, [isOpen])
}
