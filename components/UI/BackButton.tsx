import Link from "next/link"
import { cn } from "@/lib/utils"
import { ArrowSVG } from "@/components/svg/ArrowSVG"
import { ReactNode } from "react"

type ButtonProps = {
  backRoute: string
  className?: string
  svgClassName?: string
  children: ReactNode,
}

export default function BackButton({ backRoute, className, svgClassName, children }: ButtonProps) {
  return (
    <div className={cn("w-fit group", className)}>
      <Link href={backRoute} className="menu-item">
        <span className="inline-flex gap-2">
          <ArrowSVG className={cn("w-5 h-5 group-hover:rotate-45 duration-100 transition-all", svgClassName)} />
          {children}
        </span>
      </Link>
    </div>
  )
}
