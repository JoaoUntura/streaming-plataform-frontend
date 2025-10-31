import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { PlayCircle } from "lucide-react"
import type { Course } from "@/lib/types"

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  const thumbnailUrl = course.thumbNailId
    ? `http://localhost:8080/file/image?thumbNailId=${course.thumbNailId}`
    : "/course-thumbnail.png"

  const videoCount = course.videoList?.length || 0

  return (
    <Link href={`/course/${course.externalId}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border bg-card">
        <div className="relative aspect-video overflow-hidden bg-muted">
          <img
            src={thumbnailUrl || "/placeholder.svg"}
            alt={course.title || "Course thumbnail"}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <PlayCircle className="w-16 h-16 text-white" />
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {course.title || "Curso sem título"}
          </h3>
          <p className="text-sm text-muted-foreground">
          {course.description || "Curso sem título"}
          </p>
          <p className="text-sm text-muted-foreground">
            {videoCount} {videoCount === 1 ? "vídeo" : "vídeos"}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
