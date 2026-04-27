import ImageVercel from "next/image"
import Loader from "@/components/UI/Loader"
import PlaySVG from "@/components/svg/PlaySVG"
import { useRef, useState, useEffect, useCallback } from "react"
import { useSafeLocalStorage } from "@/hooks/useSafeLocalStorage"
import { cn } from "@/lib/utils"

type VideoPlayerProps = {
  src: string
  mediaType: "video" | "image"
  videoType?: "introVideo" | "courseVideo" | "backgroundVideo"
  videoId?: string
  poster?: string
  courseId?: string
  allowFullScreen?: boolean
  className?: string
}

const VideoPlayer = ({ src, videoId, videoType, poster, courseId, mediaType, allowFullScreen = true, className = "" }: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)
  const safeLocalStorage = useSafeLocalStorage()

  //localStorage key for faster call
  const storageKey = `video_${courseId}_${videoId}_time`
  // Track if this is a course video that requires progress tracking
  const isCourseVideo = Boolean(courseId && videoType === "courseVideo" && src && videoId)

  useEffect(() => {
    setIsLoading(true)

    if (poster) {
      const img = new Image()
      img.onload = () => setIsLoading(false)
      img.onerror = () => {
        console.warn("Poster image failed to load")
        setIsLoading(false)
      }
      img.src = poster
    } else {
      setIsLoading(false)
    }
  }, [poster])

  useEffect(() => {
    if (!src) {
      console.warn("No video source provided.")
      setHasError(true)
      setIsLoading(false)
    }
  }, [src])

  useEffect(() => {
    setIsPlaying(false)

    // Only load saved time for course videos
    if (isCourseVideo && videoRef.current) {
      // Load saved time from localStorage
      const savedTime = safeLocalStorage.getItem(storageKey)
      if (savedTime) {
        videoRef.current.currentTime = parseFloat(savedTime)
      }
    }
  }, [src, storageKey, isCourseVideo, safeLocalStorage])

  const togglePlayback = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.paused ? video.play() : video.pause()
  }, [])

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const video = videoRef.current
      if (!video) return

      if (event.key.toLowerCase() === "m") {
        video.muted = !video.muted
      }

      if (event.key.toLowerCase() === "f") {
        if (!document.fullscreenElement) {
          video.requestFullscreen?.().catch(console.error)
        } else {
          document.exitFullscreen?.().catch(console.error)
        }
      }

      if (event.code === "ArrowRight") {
        if (video.currentTime < video.duration) {
          video.currentTime = Math.min(video.currentTime + 10, video.duration)
        } else {
          video.currentTime = 0
        }
      }

      if (event.code === "ArrowLeft") {
        if (video.currentTime > 0) {
          video.currentTime = Math.max(video.currentTime - 10, 0)
        } else {
          video.currentTime = video.duration
        }
      }

      if (event.code === "ArrowUp") {
        video.volume = Math.min(video.volume + 0.1, 1)
      }

      if (event.code === "ArrowDown") {
        video.volume = Math.max(video.volume - 0.1, 0)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [])

  // Reset state when src changes
  useEffect(() => {
    setIsPlaying(false)
    setHasError(false)
    setHasPlayed(false)
    setIsLoading(true)
  }, [src])

  const lastSavedTime = useRef(0)
  const handleTimeUpdate = () => {
    const video = videoRef.current
    // Only save progress for course videos
    if (isCourseVideo && video) {
      const currentTime = Math.floor(video.currentTime)
      if (currentTime % 5 === 0 && currentTime !== lastSavedTime.current) {
        safeLocalStorage.setItem(storageKey, currentTime.toString())
        lastSavedTime.current = currentTime
      }
    }
  }

  return (
    <div
      className={cn(
        "relative aspect-[16/9] focus:outline-none",
        className,
        mediaType === "image" && "aspect-square w-fit max-w-[425px] flex-shrink-0 flex-grow-0 place-self-center"
      )}
      tabIndex={-1}>
      {isLoading && <FallbackUI className="absolute w-full h-full object-cover" />}
      {hasError && <ErrorUI className="absolute w-full h-full object-cover" />}
      {mediaType === "video" ? (
        <>
          <video
            ref={videoRef}
            key={src}
            tabIndex={-1}
            className={cn("w-full h-full object-cover kill-focus")}
            preload="auto"
            poster={poster || undefined}
            crossOrigin="anonymous"
            controls={hasPlayed}
            onCanPlay={() => {
              setIsLoading(false)
            }}
            onPlay={() => {
              setIsPlaying(true)
              setHasPlayed(true)
              console.log("video just started to play")
            }}
            onPause={() => {
              setIsPlaying(false)
              console.log("video just been paused")
            }}
            onError={(e) => {
              console.error("Video failed to load", e)
              setHasError(true)
            }}
            onTimeUpdate={isCourseVideo ? handleTimeUpdate : undefined}
            controlsList={`nodownload ${allowFullScreen ? "" : "nofullscreen"}`} // ⛔ disables download button in Chrome/Edge
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
          <PlayButton
            togglePlayback={togglePlayback}
            className={cn("opacity-100", isPlaying && "opacity-0", (hasError || isLoading) && "hidden")}
          />
        </>
      ) : (
        <MediaViewer src={poster} />
      )}
    </div>
  )
}

const PlayButton = ({ togglePlayback, className }: { togglePlayback: () => void; className?: string | undefined }) => {
  return (
    <button
      onClick={togglePlayback}
      aria-label="Toggle video playback"
      className={cn(
        "size-12 xs:size-16 md:size-20 3xl:size-24 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full cursor-pointer flex items-center justify-center bg-black/50 hover:bg-black/80 transition-all duration-200 kill-focus",
        className
      )}>
      <PlaySVG className="w-3/4 fill-white" />
    </button>
  )
}

const MediaViewer = ({ src }: { src: string | undefined }) => {
  if (!src) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-200 dark:bg-gray-800">
        <span className="text-gray-500 dark:text-gray-400">No image available</span>
      </div>
    )
  }

  return (
    <div className="overflow-hidden w-full">
      {/* has to rename and use this name for next/image because of confliciting with browser Image api */}
      <ImageVercel
        src={src}
        alt="course thumbnail"
        width={600}
        height={600}
        loading="lazy"
        onError={(e) => {
          console.warn("Failed to load image:", src)
          e.currentTarget.style.display = "none"
        }}
        className="w-full object-cover group-hover:scale-105 transition-all duration-300"
      />
    </div>
  )
}

const FallbackUI = ({ className }: { className?: string }) => {
  return (
    <div className={cn("object-cover relative bg-wild-sand-950 aspect-[16/9] focus:outline-none", className)}>
      <div
        role="status"
        aria-label="Loading media content"
        className="flex items-center justify-center h-full w-full bg-gray-800 rounded-lg dark:bg-gray-700">
        <Loader />
      </div>
    </div>
  )
}

const ErrorUI = ({ className }: { className?: string }) => {
  return (
    <div
      className={cn("object-cover relative bg-red-950 aspect-[16/9] focus:outline-none", className)}
      role="alert"
      aria-label="Media failed to load">
      <div className="flex flex-col items-center justify-center h-full w-full bg-red-800/20 rounded-lg">
        <div className="text-red-400 text-center">
          <svg className="w-12 h-12 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
              clipRule="evenodd"
            />
          </svg>
          <p>Failed to load media</p>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer
