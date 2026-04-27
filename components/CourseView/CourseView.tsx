/* eslint-disable @next/next/no-img-element */
import Image from "next/image"
import SplitLayout from "@/components/Blocks/SplitLayout"
import NumberedList from "@/components/Blocks/NumberedList"
import BackButton from "@/components/UI/BackButton"
import CTA from "@/components/UI/CTA"
import TeacherBio from "@/components/Blocks/TeacherBio"
import VimeoPlayer from "@/components/Video/VimeoPlayer"
import { CourseStats, CourseProgram, CourseOverview, PriceList } from "./CourseElements"
import { useText } from "@/hooks/useText"
import { cn } from "@/lib/utils"
import { useAuth } from "@clerk/nextjs"
import { useEnroll } from "@/hooks/useEnroll"
import { useCourseMeta } from "./hooks/useCourseMeta"
import { Fragment, type ReactNode } from "react"
import type { Course } from "@/types/product"
import routes from "@/data/routes"

const CourseView = ({ course }: { course: Course }) => {
  const { isSignedIn } = useAuth()
  const { handleEnroll } = useEnroll()
  const { enrollmentData, courseMap, setSelectedPrice, setSelectedTierName } = useCourseMeta(course)
  const text = useText().text.publicCourse

  const renderControl = {
    cta: Boolean(course.state === "active"),
    goals: Boolean(course.goals),
    program: Boolean(course.program && course.program?.length > 0),
    teacher: Boolean(course.teacher),
    pricing: Boolean((course.priceList?.subLists?.length ?? 0) > 0)
  }

  const sections = [
    {
      show: renderControl.goals,
      render: () => (
        <SectionLayout>
          <NumberedList text={{ title: text.goals, list: course.goals ?? [] }} className="pb-8 md:pb-16" />
        </SectionLayout>
      )
    },
    {
      show: renderControl.program,
      render: () => <CourseProgram program={course.program ?? []} variant="B" />
    },
    {
      show: renderControl.teacher,
      render: () => (
        <SplitLayout
          render={TeacherBio}
          text={course.teacher}
          image={course.teacher?.photo.url}
          variation="default"
          imageOrder={2}
          imageResolution={2000}
        />
      )
    },
    {
      show: renderControl.pricing,
      render: () => (
        <PriceList
          handleEnroll={(price, tierName) =>
            handleEnroll({
              courseId: course.id,
              title: course.title,
              prices: [price],
              selectedTierName: tierName
            })
          }
          currency={course.currency}
          priceList={course.priceList}
          priceMatrix={courseMap.priceMatrix}
          prices={course.prices}
          onSalePrices={course.onSalePrices}
          priceState={course.priceState}
          priceModel={course.priceModel}
          setSelectedPrice={setSelectedPrice}
          setSelectedTierName={setSelectedTierName}
          courseId={course.id}
          courseTitle={course.title}
        />
      )
    },
    {
      show: true,
      render: () => <CTA variant="dark" role="contact-form" text={text.contactLink} link={routes.contact} />
    }
  ]

  return (
    <main className="pt-10 xl:pt-20">
      <SectionLayout>
        <BackButton backRoute={isSignedIn ? routes.academy : routes.courses} className="pb-4 -ml-1 md:m-0">
          {text.back}
        </BackButton>
        <div className="flex flex-col-reverse gap-6 mb-10 md:mb-20 xl:grid xl:grid-cols-2 xl:gap-10">
          <CourseOverview courseMap={courseMap} enrollmentData={enrollmentData} />
          {course.introVideo ? (
            <VimeoPlayer
              url={course.introVideo.url}
              className={cn("aspect-video self-center w-screen lg:w-full")}
            />
          ) : (
            <Image
              width={300}
              height={300}
              src={course.thumbnail.url}
              className="md:w-1/2 xl:w-3/5"
              alt="Course Thumbnail"
              priority
            />
          )}
        </div>
        <CourseStats course={course} className="!mx-0 px-10" />
      </SectionLayout>
      {sections.map((section, i) => section.show && <Fragment key={i}>{section.render()}</Fragment>)}
    </main>
  )
}

const SectionLayout = ({ children, className }: { children: ReactNode; className?: string }) => {
  return (
    <section className={cn("mx-5 lg:mx-10 xl:mx-28 max-w-[1580px] 3xl:mx-auto", className)}>
      {children}
    </section>
  )
}

export default CourseView
