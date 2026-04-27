import { CourseList, CourseListLayout, Tab } from "@/components/CourseList/CourseList"
import { FilterSVG } from "@/components/svg/FilterSVG"
import { useText } from "@/hooks/useText"
import { useState, useEffect, useMemo } from "react"
import { useAuth } from "@clerk/nextjs"
import { useQuery } from "@apollo/client"
import { useCheckoutStore } from "@/store/checkoutStore"
import { cn } from "@/lib/utils"
import { GET_COURSES_LIST } from "@/lib/queries"
import type { Course } from "@/types/product"

type CatalogData = {
  courses: Course[]
}
export default function DashboardPage() {
  const { userId, isLoaded } = useAuth()
  const { data: catalogData, loading: catalogLoading } = useQuery<CatalogData>(GET_COURSES_LIST)

  const purchasedCourses = useCheckoutStore((state) => state.purchasedCourses)
  const fetchMemberCourses = useCheckoutStore((state) => state.asyncActions.fetchAllMemberCourses)
  const { clearPricingSelection, clearCheckoutState, clearCheckoutCourse } = useCheckoutStore(
    (state) => state.actions
  )

  const [tab, setTab] = useState<Tab>(purchasedCourses?.length > 0 ? "enrolled" : "discover")

  useEffect(() => {
    if (userId) {
      fetchMemberCourses(userId)
      clearPricingSelection()
      clearCheckoutState()
      clearCheckoutCourse()
    }
  }, [fetchMemberCourses, userId, clearPricingSelection, clearCheckoutCourse, clearCheckoutState])

  const displayCourses: Course[] = useMemo(() => {
    if (tab === "enrolled") return purchasedCourses

    const purchasedIds = purchasedCourses.map((crs) => crs.id)

    return catalogData?.courses.filter((course) => !purchasedIds.includes(course.id)) || []
  }, [tab, purchasedCourses, catalogData])

  const handleTabChange = (newTab: Tab) => {
    setTab(newTab)
  }

  return (
    <main className={cn("bg-wild-sand-50 md:flex-grow")}>
      <CourseListLayout>
        <CourseNavigation tab={tab} setTab={setTab} />
        <CourseList
          className="flex flex-col pt-6"
          tab={tab}
          displayCourses={displayCourses}
          handleTabChange={handleTabChange}
          isLoading={catalogLoading || !isLoaded}
        />
      </CourseListLayout>
    </main>
  )
}

const CourseNavigation = ({ tab, setTab }: { tab: Tab; setTab: (tab: Tab) => void }) => {
  const text = useText().text.dashboard
  return (
    <div className="max-w-[1450px]">
      <h2 className="h2">{text.title}</h2>
      <div className="flex justify-between gap-10 text-button pt-10">
        <div className="inline-flex gap-10">
          <div onClick={() => setTab("enrolled")} className="flex flex-col gap-1 hover:cursor-pointer">
            {text.tabs.enrolled}
            <div className={cn(tab === "enrolled" && "h-[2px] bg-black w-full")} />
          </div>
          <div onClick={() => setTab("discover")} className="flex flex-col gap-1 hover:cursor-pointer">
            {text.tabs.discover}
            <div className={cn(tab === "discover" && "h-[2px] bg-black w-full")} />
          </div>
        </div>
        <div className="hover:cursor-pointer hidden md:block">
          <FilterSVG />
        </div>
      </div>
    </div>
  )
}
