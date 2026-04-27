import type { Course } from "@/types/product"
import type { Lesson } from "@/types/lesson"
import type { Video } from "@/types/media"
import { useState, useEffect } from "react"
import { useSafeLocalStorage } from "@/hooks/useSafeLocalStorage"

export const useCoursePlayState = (course: Course) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | undefined>(course?.lessons?.[0])
  const [selectedVideo, setSelectedVideo] = useState<Video | undefined>(course?.lessons?.[0]?.videosList?.[0])
  const [isClientSide, setIsClientSide] = useState(false)
  const [completedLessons, setCompletedLessons] = useState<string[]>([])
  const [completedAt, setCompletedAt] = useState<null | string>(null)
  const [nextVideo, setNextVideo] = useState<Video | null>(null)
  const safeLocalStorage = useSafeLocalStorage()

  // Initialize an load saved progress from localStorage
  useEffect(() => {
    setIsClientSide(true)
    const savedLessonId = safeLocalStorage.getItem(`course_${course.id}_lessonId`)
    const savedVideoId = safeLocalStorage.getItem(`course_${course.id}_videoId`)
    const savedCompletedLessons = JSON.parse(safeLocalStorage.getItem(`course_${course.id}_completedLessons`) || "[]")
    const savedCompletedAt = safeLocalStorage.getItem(`course_${course.id}_completedAt`)

    if (savedLessonId) {
      const foundLesson = course?.lessons && course.lessons.find((lesson) => lesson.id === savedLessonId)
      if (foundLesson) {
        setSelectedLesson(foundLesson)
        if (savedVideoId) {
          const foundVideo = foundLesson.videosList.find((video) => video.id === savedVideoId)
          if (foundVideo) {
            setSelectedVideo(foundVideo)
          } else {
            setSelectedVideo(foundLesson.videosList[0])
          }
        } else {
          setSelectedVideo(foundLesson.videosList[0])
        }
      }
    }

    setCompletedLessons(savedCompletedLessons)
    setCompletedAt(savedCompletedAt)
  }, [course, safeLocalStorage])

  // Save progress to localStorage
  useEffect(() => {
    if (isClientSide && selectedLesson) {
      safeLocalStorage.setItem(`course_${course.id}_lessonId`, selectedLesson.id)
    }
    if (isClientSide && selectedVideo) {
      safeLocalStorage.setItem(`course_${course.id}_videoId`, selectedVideo.id)
    }
  }, [isClientSide, selectedLesson, selectedVideo, course.id, safeLocalStorage])

  // Update next video when selected video changes
  useEffect(() => {
    if (!course.lessons || !selectedLesson || !selectedVideo) {
      setNextVideo(null)
      return
    }

    const currentLessonIndex = course.lessons.findIndex((lesson) => lesson.id === selectedLesson.id)
    if (currentLessonIndex === -1) {
      setNextVideo(null)
      return
    }

    const currentVideoIndexInLesson = selectedLesson.videosList.findIndex((video) => video.id === selectedVideo.id)
    if (currentVideoIndexInLesson === -1) {
      setNextVideo(null)
      return
    }

    if (currentVideoIndexInLesson < selectedLesson.videosList.length - 1) {
      setNextVideo(selectedLesson.videosList[currentVideoIndexInLesson + 1])
    } else {
      if (currentLessonIndex < course.lessons.length - 1) {
        const nextLesson = course.lessons[currentLessonIndex + 1]
        if (nextLesson && nextLesson.videosList.length > 0) {
          setNextVideo(nextLesson.videosList[0])
        } else {
          setNextVideo(null)
        }
      } else {
        setNextVideo(null)
      }
    }
  }, [selectedVideo, selectedLesson, course.lessons])

  // Save completed lessons to localStorage
  useEffect(() => {
    if (isClientSide) {
      safeLocalStorage.setItem(`course_${course.id}_completedLessons`, JSON.stringify(completedLessons))

      if (course.lessons && completedLessons.length === course.lessons.length && !completedAt) {
        const now = new Date().toISOString()
        setCompletedAt(now)
        safeLocalStorage.setItem(`course_${course.id}_completedAt`, now)
      }
    }
  }, [isClientSide, completedLessons, course.id, course.lessons, completedAt, safeLocalStorage])

  const toggleLessonCompletion = (lessonId: string) => {
    if (completedLessons.includes(lessonId)) {
      // Remove lesson from completed lessons
      setCompletedLessons(completedLessons.filter((id) => id !== lessonId))
      setCompletedAt(null) // Reset course completion if any lesson is unchecked
      localStorage.removeItem(`course_${course.id}_completedAt`)
    } else {
      // Add lesson to completed lessons
      setCompletedLessons([...completedLessons, lessonId])
    }
  }

  // Check if a lesson is completed
  const isLessonCompleted = (lessonId: string) => {
    return completedLessons.includes(lessonId)
  }

  const playNextVideo = () => {
    if (nextVideo && course.lessons) {
      const nextLesson = course.lessons.find((l) => l.videosList.some((v) => v.id === nextVideo.id))
      if (nextLesson) {
        setSelectedLesson(nextLesson)
        setSelectedVideo(nextVideo)
      }
    }
  }

  return {
    course,
    selectedLesson,
    selectedVideo,
    completedLessons,
    completedAt,
    setSelectedLesson,
    setSelectedVideo,
    toggleLessonCompletion,
    isLessonCompleted,
    nextVideo,
    playNextVideo
  }
}

export type CoursePlayType = {
  course: Course
  selectedLesson: Lesson | undefined
  selectedVideo: Video | undefined
  completedLessons: string[]
  completedAt: string | null
  setSelectedLesson: (lesson: Lesson | undefined) => void
  setSelectedVideo: (video: Video | undefined) => void
  toggleLessonCompletion: (id: string) => void
  isLessonCompleted: (id: string) => boolean
  nextVideo: Video | null
  playNextVideo: () => void
}
