import { useState } from "react"
import { useIsomorphicLayoutEffect } from "./useIsomorphicLayoutEffect"

export default function useMobile() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useIsomorphicLayoutEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 960)
    }

    handleResize()
    window.addEventListener("resize", handleResize, { passive: true })

    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return { isMobile }
}
