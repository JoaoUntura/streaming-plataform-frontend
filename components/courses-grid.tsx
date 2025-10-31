"use client"

import { useQuery } from "@apollo/client/react"
import { GET_COURSES } from "@/lib/graphql/queries"
import { CourseCard } from "./course-card"
import { Skeleton } from "@/components/ui/skeleton"
import type { Course } from "@/lib/types"

export function CoursesGrid() {
  const { data, loading, error } = useQuery<{ courses: Course[] }>(GET_COURSES)

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    console.log(error)
    return (
      <div className="text-center py-12">
        <p className="text-destructive">Erro ao carregar cursos: {error.message}</p>
      </div>
    )
  }

  if (!data?.courses || data.courses.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Nenhum curso disponível no momento.</p>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Todos os Cursos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.courses.map((course) => (
          <CourseCard key={course.externalId} course={course} />
        ))}
      </div>
    </div>
  )
}
