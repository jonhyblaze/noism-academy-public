import { ReactNode } from "react"
import { cn } from "@/lib/utils"

type BaseProps = {
  className?: string
  children: ReactNode
}

type SpacerProps = {
  x?: number
  y?: number
  bg?: string
  className?: string
}

const Main = ({ className, children }: BaseProps) => {
  return (
    <main
      className={cn(
        "bg-white flex flex-col self-center gap-10 light lg:gap-28 lg:w-full xl:gap-[120px]",
        className
      )}>
      {children}
    </main>
  )
}

const Screen = ({ className, children }: BaseProps) => {
  return (
    <section className={cn("flex flex-col lg:flex laptop:self-center", className)}>
      {children}
    </section>
  )
}

const Spacer = ({ x, y, bg, className }: SpacerProps) => {
  return (
    <div
      className={`${bg ? `bg-${bg}` : "bg-white"} ${y ? `py-${y}` : ""} ${x ? `px-${x}` : ""} ${className}`}></div>
  )
}

const Section = ({ className, id, children }: BaseProps & { id: string }) => {
  return (
    <section
      id={id}
      className={cn(
        "bg-white flex flex-col self-center px-4 md:px-10 lg:px-20 xl:px-28 laptop:self-center fhd:max-w-[1800px]",
        className
      )}>
      {children}
    </section>
  )
}

const PageLayout = ({ className, children }: BaseProps) => {
  return (
    <main
      className={cn(
        "flex flex-col w-full mx-5 md:mx-10 xl:mx-28 max-w-screen-2xl 3xl:mx-auto",
        className
      )}>
      {children}
    </main>
  )
}

export { Main, Screen, Spacer, Section, PageLayout }
