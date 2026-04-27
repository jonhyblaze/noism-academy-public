import { useEffect, useState, MouseEvent } from "react"
import type { CoursePlayType } from "./useCoursePlayState"

export const useVideoListControl = (coursePlayState: CoursePlayType) => {
  const [open, setOpen] = useState<number | null>(null)

  const lessons = coursePlayState?.course?.lessons

  const { selectedLesson, setSelectedLesson, setSelectedVideo } = coursePlayState

  useEffect(() => {
    // Open the accordion for the selected lesson
    if (!selectedLesson || !lessons) return
    if (lessons && selectedLesson) {
     const index = lessons?.findIndex((lesson) => lesson?.id === selectedLesson.id)
     setOpen(index >= 0 ? index + 1 : null)
    }
  }, [selectedLesson, lessons])

  const handleOpen = (key: number | null) => setOpen(open === key ? null : key)

  const handleLessonSelect = (e: MouseEvent<HTMLElement>) => {
    const lesson = lessons?.find((lesson) => lesson.id === e.currentTarget.id)
    if (lesson) {
      setSelectedLesson(lesson)
      setSelectedVideo(lesson.videosList[0])
    }
  }

  const handleVideoSelect = (e: MouseEvent<HTMLElement>) => {
    const video = selectedLesson?.videosList.find((video) => video.id === e.currentTarget.id)
    if (video) {
      setSelectedVideo(video)
    }
  }

  return {
    open,
    handleOpen,
    handleLessonSelect,
    handleVideoSelect
  }
}
