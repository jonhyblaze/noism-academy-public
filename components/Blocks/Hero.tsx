import Image from "next/image"
import { useCanAutoplay } from "@/hooks/useCanAutoplay"
import { cn } from "@/lib/utils"

export type HeroMediaType = {
  type: "image" | "video"
  src: string
  fallbackImage?: string
  className?: string
  alt?: string
}

type OverlayType = {
  color?: string
  opacity?: number
  className?: string
}

type HeroProps = {
  media?: HeroMediaType
  overlay?: OverlayType
  children: React.ReactNode
  className?: string
  contentClassName?: string
}

const Hero = ({ media, overlay, children, className, contentClassName } : HeroProps) => {
  const canAutoplay = useCanAutoplay(
    media?.type === "video" && typeof media?.src === "string" ? media.src : null
  )
  const renderMedia = () => {
    if (!media) {
      console.warn(
        "Please provide media input, right now it's either undefined or null. Your media input: ->",
        media
      )
      return null
    }

    if (media.type === "video" && !canAutoplay) {
      if (!media.fallbackImage) {
        console.warn("No fallbackImage/poster provided for non-autoplayable video media.")
        return null
      }
      return (
        <Image
          src={media.fallbackImage}
          fill
          quality={85}
          alt={media.alt || "Hero background image"}
          className={cn("object-cover", media.className)}
          priority
        />
      )
    }

    if (media.type === "video" && canAutoplay) {
      return (
        <video
          className={cn("absolute top-0 left-0 w-full h-full object-cover", media.className)}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          poster={media?.fallbackImage || undefined}>
          <source src={media.src} type="video/mp4" />
        </video>
      )
    }

    if (media.type === "image") {
      return (
        <Image
          src={media.src}
          alt={media.alt || "Hero background image"}
          fill
          quality={85}
          className={cn("object-cover", media.className)}
          priority
        />
      )
    }
    return null
  }

  return (
    <section
      className={cn(
        "flex flex-col justify-center relative h-screen w-screen overflow-hidden text-white",
        className
      )}>
      {renderMedia()}
      <div
        className={cn("absolute inset-0 z-10", overlay?.className)}
        style={{
          background: overlay?.color || "black",
          opacity: overlay?.opacity || 0.6
        }}
      />
      <div
        className={cn(
          "relative z-10 flex flex-col items-start px-5 md:px-16 lg:pt-20 xl:px-34 w-full max-w-[1790px] 3xl:mx-auto",
          contentClassName
        )}>
        {children}
      </div>
    </section>
  )
}

export default Hero
