import Button from "@/components/UI/Button"
import VimeoPlayer from "@/components/Video/VimeoPlayer"
import VideoList from "@/components/CoursePlay/VideoList"
import BackButton from "@/components/UI/BackButton"
import BookOpen from "@/components/svg/BookOpen"
import Download from "@/components/svg/Download"
import routes from "@/data/routes"
import { Fragment, useRef } from "react"
import { useText } from "@/hooks/useText"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { useCoursePlayState } from "./hooks/useCoursePlayState"
import { X, ArrowRight, ListVideo } from "lucide-react"
import type { Course, ProductLevel } from "@/types/product"
import type { Video } from "@/types/media"
import type { CoursePlayType } from "./hooks/useCoursePlayState"

export default function CoursePlay({ course }: { course: Course }) {
  const text = useText().text.privateCourse
  const isDesktop = useMediaQuery("(min-width:1024px)")
  const coursePlayState = useCoursePlayState(course)
  const { selectedVideo, nextVideo, playNextVideo } = coursePlayState

  const actualLayout = isDesktop ? "desktop" : "mobile"

  const layouts = {
    desktop: (
      <>
        <header className="flex gap-4 justify-between items-start pb-4 mx-3 md:mx-0">
          <BackButton backRoute={routes.dashboard}>{text.back}</BackButton>
        </header>
        <section className="flex flex-row-reverse gap-5 xl:gap-10">
          <VideoList
            className="h-auto overflow-y-scroll min-w-[272px] xl:min-w-[320px]"
            coursePlayState={coursePlayState}
          />
          <div className="flex flex-col *:md:mb-10 max-w-[920px]">
            <VimeoPlayer url={selectedVideo?.url} className="w-full h-full aspect-video max-w-[920px]" />
            <CourseOverview {...course} nextVideo={nextVideo} playNextVideo={playNextVideo} />
          </div>
        </section>
      </>
    ),
    mobile: (
      <>
        <header className="flex gap-4 justify-between items-start pb-4 px-2 md:px-0">
          <BackButton backRoute={routes.dashboard}>{text.back}</BackButton>
          <CourseMenu coursePlayState={coursePlayState} />
        </header>
        <section className="flex flex-row-reverse gap-10">
          <div className="flex flex-col *:md:mb-10 max-w-[920px]">
            <VimeoPlayer url={selectedVideo?.url} className="w-full h-full aspect-video max-w-[920px]" />
            <CourseOverview {...course} nextVideo={nextVideo} playNextVideo={playNextVideo} />
          </div>
        </section>
      </>
    )
  }

  return (
    <main className="pt-5 md:pt-10 md:px-10 xl:pb-20 xl:px-28 max-w-[1800px] 2xl:mx-auto">
      {layouts[actualLayout]}
    </main>
  )
}

const CourseMenu = ({ coursePlayState }: { coursePlayState: CoursePlayType }) => {
  const dialogRef = useRef<HTMLDialogElement>(null)

  const openMenu = () => {
    dialogRef.current?.showModal()
  }
  const closeMenu = () => {
    dialogRef.current?.close()
  }

  return (
    <>
      <button onClick={openMenu} className="flex gap-2 text-left">
        <ListVideo className="w-6 h-6" />
        <span className="menu-item">Videos</span>
      </button>

      <dialog
        ref={dialogRef}
        className="bg-wild-sand-50 h-full w-full absolute inset-0 p-0 backdrop:bg-black/80 md:max-w-screen-sm">
        <header className="w-full flex justify-between items-center  bg-[#111] text-white px-4 py-3">
          <button className="h-2 w-2 bg-white opacity-0" onClick={closeMenu}></button>
          <button onClick={closeMenu} className=" self-end justify-self-end place-self-end">
            <X className="w-6 h-6" />
          </button>
        </header>
        <VideoList className="h-auto overflow-y-scroll" coursePlayState={coursePlayState} />
      </dialog>
    </>
  )
}

const CourseOverview = (
  props: Pick<Course, "title" | "level" | "duration" | "lessons" | "programPdf" | "description"> & {
    nextVideo: Video | null
    playNextVideo: () => void
  }
) => {
  const { title, level, duration, lessons, description, programPdf, nextVideo, playNextVideo } = props

  const renderLevelLabel = (level: ProductLevel) => {
    if (level === "beginner") return "For beginners"
    if (level === "intermediate") return "For intermediate"
    if (level === "advanced") return "For advanced"

    return level
  }

  const blocks = [
    {
      show: nextVideo !== null,
      order: 1,
      render: () => (
        <aside className="flex items-center justify-between gap-4 border-black border-b-[1px] p-5 md:px-10 md:py-6 md:border-[1px]">
          <div className="flex items-center justify-between gap-4">
            <h5 className="text-button">Play next</h5>
            <p className="body-m font-bold">{nextVideo?.title}</p>
            <p className="text-black/70 body-m">{nextVideo?.duration}</p>
          </div>
          <button onClick={playNextVideo}>
            <ArrowRight className="h-6 w-6" />
          </button>
        </aside>
      )
    },
    {
      show: true,
      order: 2,
      render: () => (
        <article aria-label="course-description" className="px-5 py-6 md:px-0 md:py-8 xl:py-12">
          <h4 className="h4">{title}</h4>
          <ul className="flex flex-wrap gap-2 py-4 body-l xs:gap-4 xs:body-l">
            <li className="flex items-center gap-2 xs:gap-4">
              <span>{renderLevelLabel(level)}</span>
              <span className="text-[12px] rounded-none">■</span>
            </li>
            <li className="flex items-center gap-2 xs:gap-4">
              <span>{lessons?.reduce((acc, item) => acc + item.videosList?.length, 0)} video lectures</span>
              <span className="text-[12px] rounded-none">■</span>
            </li>
            <li>{duration} hours</li>
          </ul>
          <p className="subtitle">{description}</p>
        </article>
      )
    },
    {
      show: Boolean(programPdf),
      order: 3,
      render: () => (
        <article aria-label="pdf-link" className="py-8 px-5 md:px-10 bg-wild-sand-50">
          <div className="flex items-center gap-4 pb-6">
            <BookOpen />
            <h4 className="h4">Technical Course Guide</h4>
          </div>
          <p className="pb-4 body-l">
            This handbook expands on everything you learn in the video course—from client consultation and
            hair analysis to sectioning, braiding, sewing, and creating custom wefts.
          </p>
          <p className="pb-6 body-l">
            It includes precise measurements, technical diagrams, step-by-step instructions, tool lists and
            checklists. Use it as your structured companion during learning and as a practical reference in
            your daily work.
          </p>
          <Button
            className="items-center gap-2 w-full sm:w-72"
            onClick={() => {
              if (!programPdf?.url) return
              window.open(programPdf.url, "_blank", "noopener,noreferrer")
            }}>
            <span>Download PDF</span>
            <Download />
          </Button>
        </article>
      )
    },
    {
      show: true,
      order: 4,
      render: () => (
        <article aria-label="copyright-warning" className="px-5 pb-10 md:py-10">
          <div className="w-full h-[1px] bg-black/80 mb-6 opacity-0 md:mb-10 md:opacity-100" />
          <div className="flex flex-col md:flex-row md:gap-20 xl:gap-32">
            <h4 className="h4 pb-4 md:pb-0 whitespace-nowrap">Please note</h4>
            <div>
              <p className="body-l pb-4 ">
                All course materials are the exclusive property of NOISM Hairculture. Sharing, copying,
                recording, or distributing any lesson, image, or document — even partially — is strictly
                prohibited!
              </p>
              <p className="body-l">
                Your access is for personal use only. Violation will result in permanent removal of access
                and potential legal action.
              </p>
            </div>
          </div>
        </article>
      )
    }
  ]

  return (
    <div className="flex flex-col max-w-[920px]">
      {blocks
        .sort((a, b) => a.order - b.order)
        .map((block, i) => (
          <Fragment key={i}>{block.show && block.render()}</Fragment>
        ))}
    </div>
  )
}
