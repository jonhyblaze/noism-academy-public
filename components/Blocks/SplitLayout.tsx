import Image from "next/image"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type SplitLayoutProps<T = unknown> = {
  text: T
  image?: string
  link?: string
  className?: string
  imageOrder: 0 | 1 | 2
  imageResolution?: number
  variation?: "loose" | "tight" | "default"
  bg?: string
  render: (text: T, link?: string) => ReactNode
}

const SplitLayout = <T,>({
  text,
  image,
  render,
  link,
  className,
  imageOrder = 1,
  imageResolution = 1400,
  variation = "default",
  bg
}: SplitLayoutProps<T>) => {
  const variations = {
    loose: "lg:pl-28",
    tight: "lg:pl-16",
    default: "xl:pl-24"
  }

  const clampedResolution = Math.min(1600, Math.max(800, imageResolution))

  return (
    <section
      className={cn(
        "flex flex-col justify-between md:grid md:grid-cols-2 place-items-center text-left max-w-screen-2xl mx-auto",
        className,
        bg
      )}>
      <div
        className={cn(
          "px-5 pt-5 pb-8 md:px-10 lg:pt-16",
          variation ? variations[variation] : variations.default
        )}>
        {render ? render(text, link) : null}
      </div>
      {image && (
        <div
          className={cn(
            "h-full w-full overflow-hidden",
            imageOrder === 1 && "order-first",
            imageOrder === 2 && "order-last",
            imageOrder === 0 && "hidden lg:order-last md:block"
          )}>
          <Image
            className="w-full h-full"
            src={image}
            alt="image"
            priority
            style={{ objectFit: "cover" }}
            width={clampedResolution}
            height={clampedResolution}
          />
        </div>
      )}
    </section>
  )
}

export default SplitLayout
