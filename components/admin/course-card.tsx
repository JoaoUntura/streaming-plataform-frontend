"use client"

import { useState } from "react"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Edit, Plus, ChevronDown, ChevronUp, Video } from "lucide-react"
import { VideoList } from "./video-list"
import { Course } from "@/lib/types"

interface CourseCardProps {
  course: Course
  onEdit: () => void
  onAddVideo: () => void
}

export function CourseCard({ course, onEdit, onAddVideo }: CourseCardProps) {
  const [showVideos, setShowVideos] = useState(false)
  
  

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <CardHeader className="p-0">
        <div className="relative aspect-video bg-muted">
          <img
            src={`http://localhost:8080/file/image?thumbNailId=${course.thumbNailId}`}
            alt={course.title}
            className="w-full h-full object-cover"
          />
          <Badge className="absolute top-2 right-2 bg-background/90 text-foreground">
            {course.videoList?.length || 0} vídeos
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{course.title}</h3>

        {course.videoList && course.videoList.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowVideos(!showVideos)}
            className="w-full justify-between mt-2"
          >
            <span className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Ver vídeos
            </span>
            {showVideos ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </Button>
        )}

        {showVideos && course.videoList && (
          <div className="mt-4">
            <VideoList videos={course.videoList} />
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 pt-0 flex gap-2">
        <Button variant="outline" onClick={onEdit} className="flex-1 bg-transparent">
          <Edit className="h-4 w-4 mr-2" />
          Editar
        </Button>
        <Button onClick={onAddVideo} className="flex-1">
          <Plus className="h-4 w-4 mr-2" />
          Vídeo
        </Button>
      </CardFooter>
    </Card>
  )
}
