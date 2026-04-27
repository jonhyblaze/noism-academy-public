import { cn } from "@/lib/utils"
import { useVideoListControl } from "./hooks/useVideoListControl"
import { PlayPauseSVG } from "@/components/svg/PlayPauseSVG"
import type { MouseEvent } from "react"
import type { Lesson } from "@/types/lesson"
import type { Video } from "@/types/media"
import type { CoursePlayType } from "./hooks/useCoursePlayState"

type DropdownListProps = {
  isOpen: boolean
  videosList: Video[]
  handleVideoSelect: (e: MouseEvent<HTMLElement>) => void
  selectedId: string | null
  className?: string
}

type Chapter = {
  lesson: Lesson
  index: number
  open: number | null
  handleOpen: (key: number | null) => void
  handleLessonSelect: (e: MouseEvent<HTMLElement>) => void
  toggleLessonCompletion: (id: string) => void
  isLessonCompleted: (id: string) => boolean
}

const VideoList = ({
  coursePlayState,
  className
}: {
  coursePlayState: CoursePlayType
  className?: string
}) => {

  const { selectedVideo, toggleLessonCompletion, isLessonCompleted } = coursePlayState
  const lessons = coursePlayState?.course?.lessons ?? null

  const { open, handleOpen, handleLessonSelect, handleVideoSelect } = useVideoListControl(coursePlayState)

  if (!lessons) {
    return <div className="animate-pulse body-l">Loading...</div>
  }

  return (
    <div className={className}>
      {lessons.map((lesson, i) => (
        <div key={i} className={cn("w-full body-s bg-wild-sand-50")}>
          <div className="border-b border-gray-200">
            <Chapter
              lesson={lesson}
              index={i}
              open={open}
              handleOpen={handleOpen}
              handleLessonSelect={handleLessonSelect}
              toggleLessonCompletion={toggleLessonCompletion}
              isLessonCompleted={isLessonCompleted}
            />
            <DropdownList
              className={cn("hidden", open === i + 1 && "block bg-wild-sand-200")}
              selectedId={selectedVideo?.id ?? null}
              videosList={lesson.videosList}
              handleVideoSelect={handleVideoSelect}
              isOpen={open === i + 1}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

const Chapter = ({ lesson, index, open, handleOpen, handleLessonSelect }: Chapter) => {
  return (
    <div id={lesson.id} onClick={handleLessonSelect} className="px-4 py-2 border-b border-gray-300">
      <button
        type="button"
        className="w-full inline-flex items-center justify-between gap-4 py-2 text-left"
        onClick={() => handleOpen(index + 1)}>
        <p className="font-bold">
          {index + 1}. {lesson.title}
        </p>
        {open === index + 1 ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={cn("size-5 duration-200 transition-all", open === index + 1 && "rotate-180")}>
            <path d="M3.75 7.25a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5h-8.5Z" />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 16 16"
            fill="currentColor"
            className={cn("size-5 duration-200 transition-all", open === index + 1 && "rotate-180")}>
            <path d="M8.75 3.75a.75.75 0 0 0-1.5 0v3.5h-3.5a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5v-3.5Z" />
          </svg>
        )}
      </button>
      <div className="flex justify-between mt-2 text-black/70">
        <div className="inline-flex items-center gap-2">
          <p>
            {lesson.videosList.length} {lesson.videosList.length > 1 ? "Videos" : "Video"}
          </p>
          <p className="text-[8px]">■</p>
          <p>{Math.floor(lesson.videosList.reduce((acc, curr) => acc + curr.duration, 0))}m</p>
        </div>
      </div>
    </div>
  )
}

const DropdownList = ({
  videosList,
  isOpen,
  handleVideoSelect,
  selectedId,
  className
}: DropdownListProps) => {
  return (
    <div className={cn("w-full py-2 pt-3", className)}>
      <ul className={cn("mb-2 grid gap-y-4", isOpen && "text-black")}>
        {videosList.map((video, index) => {
          const isSelected = selectedId === video?.id
          return (
            <li
              id={video?.id}
              onClick={handleVideoSelect}
              className={cn("pl-4 flex items-center justify-between")}
              key={index}>
              <div className="flex gap-1 flex-col cursor-pointer">
                <div className="flex gap-1.5 items-center">
                  {isSelected && <PlayPauseSVG variant="play" className="h-4 w-4"/>}
                  <p className={cn("hover:underline underline-offset-2", isSelected && "underline")}>{video.title}</p>
                </div>
                <div className={cn("text-black/70 light inline-flex gap-2 items-center cursor-pointer", isSelected && "text-black")}>
                  {video.duration}m
                </div>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VideoList
