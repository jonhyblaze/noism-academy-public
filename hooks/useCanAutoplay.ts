import { useEffect, useState } from "react"
/**
 * Detects whether autoplay works in the current browser/device.
 * Returns true if autoplay is supported, false otherwise.
 */
export function useCanAutoplay(videoSrc: string | null) {
  const [canAutoplay, setCanAutoplay] = useState(true)

  useEffect(() => {
    // Optional: early return if string is empty or null/undefined
    if (!videoSrc || videoSrc?.trim() === "") {
      // console.info("Background source is not autoplayable. Video src type is ->", videoSrc)
      setCanAutoplay(false)
      return
    }

    const testAutoplay = async () => {
      const video = document.createElement("video")
      video.src = videoSrc
      video.muted = true
      video.playsInline = true

      try {
        await video.play()
        setCanAutoplay(true)
      } catch {
        setCanAutoplay(false)
      }
    }

    testAutoplay()
  }, [videoSrc])

  return canAutoplay
}
