import Button from "@/components/UI/Button"
import CourseListItem from "@/components/CourseList/CourseListItem"
import Skeleton from "@/components/skeletons/CourseListSkeleton"
import EmptyCart from "@/components/svg/EmptyCart"
import FullCart from "@/components/svg/FullCart"
import { useText } from "@/hooks/useText"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"
import type { Course } from "@/types/product"

export type Tab = "enrolled" | "discover"
export type CLiVariation = "public" | "private" | "disabled"

type CourseListProps = {
  displayCourses: Course[]
  isLoading?: boolean
  tab?: Tab
  className?: string
  handleTabChange?: (tab: Tab) => void
}
export const CourseListLayout = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <section
      className={cn(
        "bg-wild-sand-50 px-5 py-10 md:p-10 lg:py-16 xl:px-30 2xl:mx-auto max-w-[1760px]",
        className
      )}>
      {children}
    </section>
  )
}

export const CourseList = ({
  displayCourses,
  tab,
  handleTabChange,
  isLoading = false,
  className
}: CourseListProps) => {
  if (isLoading) {
    return (
      <div className={className}>
        <Skeleton length={tab === "enrolled" ? 2 : 3} />
      </div>
    )
  }

  const isCoursePrivate = !!(tab && handleTabChange)

  return (
    <div className={cn("gap-6", className)}>
      {displayCourses?.map((item, index) => (
        <CourseListItem
          key={item.id}
          index={index}
          course={item}
          variation={tab === "enrolled" ? "private" : "public"}
        />
      ))}
      {isCoursePrivate && (
        <CourseListEmpty
          tab={tab}
          handleTabChange={handleTabChange}
          isEmpty={displayCourses?.length === 0}
        />
      )}
    </div>
  )
}

const CourseListEmpty = ({
  tab,
  isEmpty,
  handleTabChange
}: {
  tab: Tab
  isEmpty: boolean
  handleTabChange: (tab: Tab) => void
}) => {
  const text = useText().text.dashboard
  const stateText = tab === "enrolled" ? text.states.empty : text.states.completed
  const Icon = tab === "enrolled" ? EmptyCart : FullCart

  return (
    <div className={cn("hidden", isEmpty && "block")}>
      <Icon />
      <div className="body-l">
        <h5 className="h5 pb-2">{stateText.title}</h5>
        <div className="flex-col flex gap-1">
          {stateText.body.split("|").map((p, index) => (
            <p key={index}>{p}</p>
          ))}
        </div>
      </div>
      <Button
        onClick={() => handleTabChange("discover")}
        variation="outline-black"
        className={cn("button-solid-black mt-5", tab === "discover" && "hidden")}>
        {text.button}
      </Button>
    </div>
  )
}
