"use client"

import type { Course } from "@/lib/types"
import { CourseCard } from "./course-card"

interface CourseListProps {
  courses: Course[]
  onEditCourse: (course: Course) => void
  onAddVideo: (course: Course) => void
}

export function CourseList({ courses, onEditCourse, onAddVideo }: CourseListProps) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
          <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-foreground mb-2">Nenhum curso encontrado</h3>
        <p className="text-muted-foreground">Comece criando seu primeiro curso clicando no botão acima</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <CourseCard
          key={course.externalId}
          course={course}
          onEdit={() => onEditCourse(course)}
          onAddVideo={() => onAddVideo(course)}
        />
      ))}
    </div>
  )
}
