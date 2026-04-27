import VideoPlayer from "@/components/VideoPlayer"
import { useCallback, useEffect, useRef, useState } from "react"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { ChevronSVG } from "./svg/ChevronSVG"
import { cn } from "@/lib/utils"
import { clientsFeedback } from "@/data/testimonials"

export type Testimonial = {
  name: string
  role: string
  location: string
  feedback: string[]
  headshot: string
  video?: string
}

type TestimonialVariant = "single" | "multi"

type TestimonialsProps = {
  items?: Testimonial[]
  className?: string
}

export default function Testimonials({ items = clientsFeedback, className }: TestimonialsProps) {
  const listRef = useRef<HTMLUListElement>(null)
  const actualVariant: TestimonialVariant = items.length > 1 ? "multi" : "single"
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)
  const [scrollPosition, setScrollPosition] = useState({
    start: true,
    end: false
  })

  const updateScroll = useCallback(() => {
    const el = listRef.current
    if (!el) return

    const { scrollLeft, scrollWidth, clientWidth } = el

    const atStart = scrollLeft <= 0
    const atEnd = scrollLeft + clientWidth >= scrollWidth - 1

    setScrollPosition((prev) => {
      if (prev.start === atStart && prev.end === atEnd) return prev
      return { start: atStart, end: atEnd }
    })
  }, [])

  const scroll = (direction: "left" | "right") => {
    const el = listRef.current
    if (!el) return

    const scrollMagnitude = 0.5
    const scrollAmount = el.clientWidth * scrollMagnitude

    el.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth"
    })
  }

  useEffect(() => {
    const el = listRef.current
    if (!el) return

    updateScroll()
    el.addEventListener("scroll", updateScroll)

    return () => el.removeEventListener("scroll", updateScroll)
  }, [updateScroll])

  useEffect(() => {
    window.addEventListener("resize", updateScroll)
    return () => window.removeEventListener("resize", updateScroll)
  }, [updateScroll])

  console.log(items)

  return (
    <section className={cn("bg-uikit-white", className)}>
      <div
        className={cn(
          "2xl:max-w-screen-2xl 2xl:mx-auto",
          actualVariant === "multi" && "-mr-5 md:-mr-10 xl:-mr-36"
        )}>
        <header className="relative flex flex-col justify-between w-full pb-4 lg:pb-10 max-w-[90%] lg:flex-row lg:gap-0 laptop:max-w-[85%]">
          <div className="space-y-4">
            <h6 className="menu-item ">Success Stories</h6>
            <h2 className="h3 md:w-1/2 lg:w-5/6">What our students experience</h2>
          </div>
          <aside
            className={cn(
              "hidden justify-between self-end gap-2 lg:gap-6",
              actualVariant === "multi" && "lg:flex"
            )}>
            <button
              disabled={scrollPosition.start}
              className="p-3 lg:p-4 rounded-full text-white bg-uikit-black-50 hover:bg-uikit-black-70 transition-colors duration-200 disabled:hover:bg-uikit-black-50"
              onClick={() => scroll("left")}>
              <ChevronSVG className="-rotate-90 size-3" />
            </button>
            <button
              disabled={scrollPosition.end}
              className="p-3 lg:p-4 rounded-full text-white bg-uikit-black-50 hover:bg-uikit-black-70 transition-colors duration-200 disabled:bg-uikit-black-50 disabled:hover:bg-uikit-black-50"
              onClick={() => scroll("right")}>
              <ChevronSVG className="rotate-90 size-3" />
            </button>
          </aside>
        </header>
        <ul
          className={cn(
            actualVariant === "multi" &&
              cn(
                "flex gap-4 overflow-x-auto pb-3 scrollbar-hide snap-x snap-mandatory",
                expandedIndex !== null ? "items-start" : "items-stretch"
              )
          )}
          ref={listRef}>
          {items.map((testimonial, index) => (
            <FeedbackCard
              testimonial={testimonial}
              key={testimonial.name + index}
              isExpanded={expandedIndex === index}
              onExpandChange={(expanded) => setExpandedIndex(expanded ? index : null)}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}

const FeedbackCard = ({
  testimonial,
  isExpanded,
  onExpandChange
}: {
  testimonial: Testimonial
  isExpanded: boolean
  onExpandChange: (expanded: boolean) => void
}) => {
  const isMobile = useMediaQuery("(max-width: 1024px)")

  const renderMobileParagraphs = () => {
    if (isExpanded) {
      return (
        <>
          <div className="space-y-4 max-w-2xl">
            {testimonial.feedback.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          <button
            onClick={() => onExpandChange(false)}
            className="w-fit group flex gap-2 items-center text-uikit-black-50">
            Show less
            <ChevronSVG className="size-3 rotate-0 group-hover:rotate-180 transition-transform duration-200" />
          </button>
        </>
      )
    } else
      return (
        <>
          <div className="space-y-4 max-w-2xl">
            <p>{testimonial.feedback[0]}</p>
          </div>
          <button
            onClick={() => onExpandChange(true)}
            className="w-fit group flex gap-2 items-center text-uikit-black-50">
            Show more
            <ChevronSVG className="size-3 rotate-180 group-hover:rotate-0 transition-transform duration-200" />
          </button>
        </>
      )
  }

  const renderDesktopParagraph = () => {
    const hasMore = testimonial.feedback.length > 2

    if (!hasMore || isExpanded) {
      return (
        <>
          <div className={cn("space-y-4 max-w-xl laptop:max-w-2xl 2xl:max-w-3xl")}>
            {testimonial.feedback.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
          {hasMore && (
            <button
              onClick={() => onExpandChange(false)}
              className="w-fit group flex gap-2 items-center text-uikit-black-50">
              Show less
              <ChevronSVG className="size-3 rotate-0 group-hover:rotate-180 transition-transform duration-200" />
            </button>
          )}
        </>
      )
    }

    return (
      <>
        <div className="space-y-4 max-w-xl laptop:max-w-2xl 2xl:max-w-3xl">
          {testimonial.feedback.slice(0, 2).map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <button
          onClick={() => onExpandChange(true)}
          className="w-fit group flex gap-2 items-center text-uikit-black-50">
          Show more
          <ChevronSVG className="size-3 rotate-180 group-hover:rotate-0 transition-transform duration-200" />
        </button>
      </>
    )
  }

  return (
    <li className="bg-wild-sand-50 flex flex-col snap-start min-w-[90%] laptop:min-w-[85%] lg:flex-row">
      <div className="relative w-full pb-[100%] lg:pb-0 lg:w-5/12 xl:w-1/3">
        <div className="absolute inset-0 lg:static lg:h-full">
          {testimonial.video ? (
            <VideoPlayer
              src={testimonial.video}
              poster={testimonial.headshot}
              mediaType="video"
              className="object-cover w-full h-full"
              allowFullScreen={false}
            />
          ) : (
            <img
              src={testimonial.headshot}
              className={cn("object-cover w-full h-full", isExpanded && "lg:max-h-[460px] laptop:max-h-[432px]" )}
              alt={testimonial.name}
            />
          )}
        </div>
      </div>

      <article className="flex flex-col gap-2 justify-between body-l p-6 md:p-8 md:pb-12 xl:p-10">
        {isMobile ? renderMobileParagraphs() : renderDesktopParagraph()}

        <footer className="pt-3 space-y-1">
          <h4 className="h5">{testimonial.name}</h4>
          <p className="inline-flex items-center gap-1.5 body-m sm:gap-2 sm:body-l ">
            <span>{testimonial.role}</span>
            <span>•</span>
            <span>{testimonial.location}</span>
          </p>
        </footer>
      </article>
    </li>
  )
}
