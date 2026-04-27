import Image from "next/image"
import Link from "next/link"
import Label from "@/components/UI/Label"
import Button from "@/components/UI/Button"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import type { Course } from "@/types/product"
import type { CLiVariation } from "./CourseList"

export type CourseDataT = Pick<
  Course,
  | "id"
  | "state"
  | "productType"
  | "productFormat"
  | "priceModel"
  | "language"
  | "priceState"
  | "prices"
  | "onSalePrices"
> & {
  computedCurrency: string
  onSale?: boolean
  isFree?: boolean
  isFresh?: boolean
  level: string
}

export const CLiLayout = ({
  children,
  className,
  slug,
  variation
}: {
  slug: string
  children: ReactNode
  className?: string
  variation?: CLiVariation
}) => {
  return (
    <Link
      href={slug}
      className={cn(
        "flex flex-col w-full lg:flex-row hover:cursor-pointer group",
        variation === "disabled" && "hover:cursor-default",
        className
      )}
      role={variation === "disabled" ? "banner" : "link"}>
      {children}
    </Link>
  )
}

export const CLiThumbnail = ({
  thumbnailUrl,
  index,
  location
}: {
  thumbnailUrl: string
  index: number
  location?: string
}) => {
  return (
    <div className="relative overflow-hidden flex-shrink-0 flex-grow-0 w-full lg:w-[300px]">
      {location && (
        <>
          <div className="absolute bg-black/40 w-full h-full" />
          <h5 className="z-10 italic-title absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl whitespace-nowrap text-center lg:group-hover:scale-110 transition-all duration-300">
            {location}
          </h5>
        </>
      )}
      <Image
        src={thumbnailUrl}
        width={500}
        height={500}
        quality={75}
        priority={index < 5}
        alt="Product thumbnail"
        className={cn("w-full md:h-full object-cover lg:group-hover:scale-105 transition-all duration-300")}
      />
    </div>
  )
}

export const CLiHeader = ({
  courseData,
  labels,
  variation
}: {
  courseData: CourseDataT
  courseProgress?: number
  certificate: string | boolean
  variation: CLiVariation
  labels: {
    [key: string]: string
  }
}) => {
  return (
    <div className="flex gap-2 flex-wrap md:flex-nowrap md:justify-between">
      <div className="flex gap-2 flex-wrap">
        <Label>{courseData.productFormat}</Label>
        <Label>{courseData.language}</Label>
      </div>
      <div className={cn("flex gap-2", variation === "private" && "hidden")}>
        {courseData.isFresh && (
          <Label variation="pink" className="inline-flex">
            {labels.new}
          </Label>
        )}
        {courseData.isFree && courseData.state === "active" && (
          <Label variation="green" className="inline-flex">
            {labels.free}
          </Label>
        )}
      </div>
    </div>
  )
}

export const CLiBody = ({ title, body }: { title: string; body: string; slug: string }) => {
  const renderBody = () => {
    return (
      <h4
        className={cn(
          "h5 mt-4 mb-2 font-medium-extended lg:no-underline lg:group-hover:underline lg:group-hover:underline-offset-4 lg:transition-all lg:duration-300"
        )}>
        {title}
      </h4>
    )
  }

  return (
    <div className="flex flex-col h-full mb-10">
      {renderBody()}
      <p className="body-l laptop:max-w-screen-lg">{body}</p>
    </div>
  )
}

export const CLiFooter = ({
  courseData,
  button,
  disabled,
  variation
}: {
  courseData: CourseDataT
  button: { [key: string]: string }
  disabled?: boolean
  variation: CLiVariation
}) => {
  const renderFooter = () => {
    if (variation === "public") {
      return (
        <Button
          className={cn(
            "menu-item w-full sm:w-auto",
            courseData.state === "active" || (courseData.state === "upcoming" && "w-auto")
          )}
          variation="outline-black"
          disabled={disabled}>
          {button.active}
        </Button>
      )
    }

    if (variation === "private") {
      return (
        <Button
          className={cn(
            "menu-item w-full sm:w-auto",
            courseData.state === "active" || (courseData.state === "upcoming" && "w-auto")
          )}
          variation="outline-black"
          disabled={disabled}>
          Watch Course
        </Button>
      )
    }
    return null
  }

  return (
    <div className="flex flex-col justify-start gap-4 pb-4 text-button xs:flex-row xs:justify-between xs:items-center">
      {renderFooter()}
    </div>
  )
}

export const ProgressBar = ({
  text,
  courseProgress,
  completedAt
}: {
  courseProgress: number
  completedAt: string | null
  text: {
    progress: string
    complete: string
  }
}) => {
  const completion = courseProgress < 100 ? text.progress : `${text.complete}d ${completedAt}`
  return (
    <div className={cn("hidden flex-col gap-2 pb-4", completion && "flex")}>
      <div className="flex justify-between items-center">
        <span className="body-l text-wild-sand-600">{completion}</span>
        <span className="body-l text-wild-sand-600">{courseProgress}%</span>
      </div>
      <div className="flex items-center justify-between w-full h-2 rounded-lg bg-wild-sand-200">
        <div style={{ width: `${courseProgress}%` }} className=" h-full bg-black rounded-lg"></div>
      </div>
    </div>
  )
}
