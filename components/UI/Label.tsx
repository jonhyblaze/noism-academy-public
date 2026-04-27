import { cn } from "@/lib/utils"
import { ReactNode, MouseEvent } from "react"

type LabelVariation = "pink" | "green" | "orange" | "dark-gray" | "dark-grey" | "default"
type LabelType =  "duration" | "format" | "location" | "language" | "difficulty"

type LabelProps = {
  className?: string
  type?: LabelType
  variation?: LabelVariation
  children: ReactNode
  onClick?: (e: MouseEvent<HTMLDivElement>) => void
}

const Label = ({ children, onClick, className, variation }: LabelProps) => {
  const variantMap: Record<LabelVariation, string> = {
    pink: "bg-[#9747FF1A] text-[#9747FF]",
    green: "bg-[#e5f9e6] text-[#00b412]",
    orange: "bg-[#fef1de] text-[#FF8420]",
    "dark-gray": "bg-[#E0E0E0] text-[#4F4F4F]",
    "dark-grey": "bg-[#E0E0E0] text-[#4F4F4F]",
    default: "bg-wild-sand-50 text-black"
  }

  const variant = variantMap[variation ?? "default"]

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : "contentinfo"}
      className={cn(
        "inline-flex w-fit  items-center gap-2 px-4 py-[6px] uppercase rounded-full extended text-[12px]",
        variant,
        className
      )}>
      {children}
    </div>
  )
}

export default Label
