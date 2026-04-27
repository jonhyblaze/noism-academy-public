import { useEffect } from "react"

export const useDisableSpaceScroll = () => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        const activeElement = document.activeElement
        const tag = activeElement?.tagName?.toLowerCase()

        // Allow space in input/textarea
        if (tag === "input" || tag === "textarea") {
          return
        }

        // Prevent default scroll behavior for media-related keys
        if (["Space", "ArrowUp", "ArrowDown"].includes(e.code)) {
          e.preventDefault()
        }
      }
    }

    // Use lower priority (no capture) so video player gets first chance
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])
}
