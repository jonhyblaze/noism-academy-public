import Image from "next/image"
import { useCarousel } from "@/hooks/useCarousel"
import { ArrowSVG } from "@/components/svg/ArrowSVG"
import { useEffect, useMemo, useRef } from "react"
import { cn } from "@/lib/utils"
import { AnimatePresence, motion, PanInfo } from "framer-motion"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { MediaItem, MediaType } from "@/types/media"

type MediaCarouselProps = {
  media: MediaItem[]
  className?: string
}

export default function MediaCarousel({ media, className }: MediaCarouselProps) {
  const { currentIndex, next, previous } = useCarousel(media?.length)
  const isMobile = useMediaQuery("(max-width:524px)")

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return
      }

      if (event.key === "ArrowLeft") previous()
      if (event.key === "ArrowRight") next()
    }
    // Add event listener
    window.addEventListener("keydown", handleKeyDown)

    // Cleanup function to remove event listener
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [next, previous]) // Dependencies array includes next and previous functions

  const visibleIndices = useMemo(() => {
    const total = media.length
    return Array.from({ length: 5 }, (_, i) => (currentIndex + i - 2 + total) % total)
  }, [currentIndex, media.length])

  return (
    <div className={cn("relative w-full grid md:gap-y-10 mx-auto", className)}>
      {isMobile ? (
        <MobileCarousel media={media} currentIndex={currentIndex} next={next} previous={previous} />
      ) : (
        <DesktopCarousel
          media={media}
          currentIndex={currentIndex}
          className={className}
          visibleIndices={visibleIndices}
        />
      )}
      <CarouselNavigation
        length={media.length}
        currentIndex={currentIndex}
        next={next}
        previous={previous}
      />
    </div>
  )
}

type DesktopCarouselProps = {
  media: MediaItem[]
  className?: string
  currentIndex: number
  visibleIndices: number[]
}

const DesktopCarousel = ({ media, className, visibleIndices, currentIndex }: DesktopCarouselProps) => {
  return (
    <div className={cn("hidden min-[525px]:block relative overflow-hidden", className)}>
      <div className="flex items-center justify-center gap-4">
        {visibleIndices.map((index, position) => {
          const centralSlide = index === currentIndex
          return (
            <div
              key={currentIndex + "-" + position}
              className={cn(
                "transition-none relative aspect-[3/4.2]",
                position === 2 ? "h-full w-full min-w-[400px] lg:w-[500px]" : "h-64 lg:w-[200px]"
              )}>
              <MediaContent src={media[index]} isCenter={centralSlide} />
            </div>
          )
        })}
      </div>
    </div>
  )
}

type MobileCarouselProps = Pick<DesktopCarouselProps, "media" | "currentIndex"> & {
  next: () => void
  previous: () => void
}

const swipeVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 1,
    zIndex: 0
  }),
  center: {
    x: 0,
    opacity: 1,
    zIndex: 1
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 1,
    zIndex: 0
  })
}

const swipeConfidenceThreshold = 1200

const swipePower = (offset: number, velocity: number) => {
  return Math.abs(offset) * velocity
}

const MobileCarousel = ({ media, currentIndex, next, previous }: MobileCarouselProps) => {
  // We need to track direction locally to tell the animation which way to slide
  // 1 = next (slide to left), -1 = previous (slide to right)

  const indexRef = useRef(currentIndex)
  // 2. We store the calculated direction in a ref so it persists without causing extra re-renders
  const directionRef = useRef(0)

  if (currentIndex !== indexRef.current) {
    // Standard direction check
    if (currentIndex > indexRef.current) {
      directionRef.current = 1 // Next
    } else {
      directionRef.current = -1 // Prev
    }

    // Optional: Handle "Wrap Around" edge cases
    // If going from Last -> First (e.g. 4 -> 0), that is technically "Next"
    if (indexRef.current === media.length - 1 && currentIndex === 0) {
      directionRef.current = 1
    }
    // If going from First -> Last (e.g. 0 -> 4), that is technically "Previous"
    if (indexRef.current === 0 && currentIndex === media.length - 1) {
      directionRef.current = -1
    }

    // Update the ref to the new current index
    indexRef.current = currentIndex
  }

  const onDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, { offset, velocity }: PanInfo) => {
    const swipe = swipePower(offset.x, velocity.x)

    if (swipe < -swipeConfidenceThreshold) {
      next()
    } else if (swipe > swipeConfidenceThreshold) {
      previous()
    }
  }

  return (
    <div className="relative overflow-hidden aspect-[3.5/5]">
      <AnimatePresence initial={false} custom={directionRef.current}>
        <motion.div
          key={currentIndex}
          custom={directionRef.current}
          variants={swipeVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 250, damping: 25 },
            opacity: { duration: 0.2 }
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={1}
          onDragEnd={onDragEnd}
          className="absolute cursor-grab active:cursor-grabbing">
          <MediaContent src={media[currentIndex]} isCenter={true} className="pointer-events-none" />
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

const getMediaType = (src: MediaItem): MediaType => {
  if (!src?.mimeType) return "image"
  if (src.mimeType.includes("video")) return "video"
  if (src.mimeType.includes("image")) return "image"
  return "image"
}

type MediaContentProps = {
  src: MediaItem
  isCenter: boolean
  className?: string
}

const MediaContent = ({ src, isCenter, className }: MediaContentProps) => {
  const mediaType = getMediaType(src)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    if (mediaType === "video" && videoRef.current) {
      const el = videoRef.current
      if (isCenter) {
        el.play().catch((err) => console.warn("Autoplay failed:", err))
      } else {
        el.pause()
      }
    }
  }, [isCenter, mediaType])

  if (mediaType === "video") {
    return (
      <video
        ref={videoRef}
        src={src.url}
        preload="metadata"
        className={cn("object-cover w-full h-full", className)}
        style={{ objectPosition: "0% 0%" }}
        controls={false}
        controlsList="nodownload nofullscreen noplaybackrate"
        disablePictureInPicture
        playsInline
        muted
        loop
      />
    )
  }

  return (
    <Image
      src={src.url}
      alt="media"
      width={500}
      height={500}
      className={cn("object-cover w-full h-full aspect-[10.5/16]", className)}
      style={{ objectPosition: "0% 0%" }}
    />
  )
}

const CarouselNavigation = ({
  length,
  currentIndex,
  next,
  previous
}: {
  length: number
  currentIndex: number
  next: () => void
  previous: () => void
}) => {
  return (
    <nav className="w-full px-2 sm:px-5 pt-6 flex justify-center h-12 md:pt-0 text-center">
      <div className="body-md inline-flex items-center w-auto justify-center">
        <button
          aria-label="Previous slide"
          style={{ WebkitTapHighlightColor: "transparent" }}
          className="pl-4 h-12 flex items-center focus:outline-none select-none touch-none "
          onClick={previous}>
          <ArrowSVG className="h-4 w-4 bottom-[1px] relative" />
          <span className="px-4 w-12">{String(currentIndex + 1).padStart(2, "0")}</span>
        </button>
        <div className="h-[1px] w-32 bg-black" />
        <button
          aria-label="Next slide"
          style={{ WebkitTapHighlightColor: "transparent" }}
          className="pr-4 h-12 flex items-center focus:outline-none select-none touch-none"
          onClick={next}>
          <span className="px-4">{String(length).padStart(2, "0")}</span>
          <ArrowSVG className="h-4 w-4 bottom-[1px] relative rotate-180" />
        </button>
      </div>
    </nav>
  )
}
