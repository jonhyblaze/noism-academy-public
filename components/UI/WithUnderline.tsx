import { cn } from "@/lib/utils"
import { createElement, ReactNode } from "react"

type WithUnderlineProps = {
  children: ReactNode
  className?: string
  htmlTag?: "li" | "div" | "span" | "a" | "button"
  underlineClassName?: string
  color?: "black" | "white"
  isActive: boolean
  underlineWidth?: "full" | "half" | "quarter"
  underlinePosition?: "bottom" | "top"
  underlineOffset?: string
}

const WithUnderline = ({
  children,
  className,
  htmlTag = "div",
  underlineClassName,
  color = "black",
  isActive,
  underlineWidth = "full",
  underlinePosition = "bottom",
  underlineOffset = "32px md:22px"
}: WithUnderlineProps) => {
  const widthClass = {
    full: "group-hover:w-full",
    half: "group-hover:w-1/2",
    quarter: "group-hover:w-1/4"
  }[underlineWidth]

  const positionClass = underlinePosition === "top" ? "bottom-full" : "top-full"
  const hasCustomOffset = underlineOffset !== "32px md:22px"

  const offsetClass = hasCustomOffset
    ? underlineOffset.includes("md:")
      ? `top-[${underlineOffset.split(" ")[0]}] ${underlineOffset.split(" ")[1]}`
      : `top-[${underlineOffset}]`
    : ""

  return createElement(
    htmlTag,
    {
      className: cn(
        "relative flex flex-col gap-[1px] group transition-opacity duration-300",
        className
      )
    },
    children,
    createElement("span", {
      className: cn(
        "absolute h-[2px] w-0 transition-all duration-300 md:block",
        color === "white" ? "bg-white" : "bg-black",
        widthClass,
        isActive ? "w-full" : `w-0 ${widthClass}`,
        hasCustomOffset ? offsetClass : positionClass,
        underlineClassName
      )
    })
  )
}

export default WithUnderline
