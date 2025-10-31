"use client"

import { useQuery } from "@apollo/client/react"
import { GET_COURSES } from "@/lib/graphql/queries"
import { VideoPlayer } from "./video-player"
import { VideoList } from "./video-list"
import { Skeleton } from "@/components/ui/skeleton"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { useState } from "react"
import type { Course, Video } from "@/lib/types"
import { gql } from "@apollo/client"
import { VideoReviewsList } from "./videoReviewsList"

interface CourseDetailsProps {
  courseId: string
}

export function CourseDetails({ courseId }: CourseDetailsProps) {
  const { data, loading, error } = useQuery<{ courseById: Course }>(
    gql`
      query GetCourse($externalId: String!) {
        courseById(externalId: $externalId) {
          externalId
          title
          thumbNailId
          description
          videoList {
            externalId
            manifestId
            thumbNailId
            title
          }
        }
      }
    `,
    {
      variables: { externalId: courseId },
    }
  );
  
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  const course = data?.courseById



  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="h-8 w-32 mb-6" />
        <Skeleton className="h-10 w-3/4 mb-4" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Skeleton className="aspect-video w-full rounded-lg" />
          </div>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <Skeleton key={i} className="h-24 w-full" />
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-destructive">Erro ao carregar curso: {error.message}</p>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-muted-foreground">Curso não encontrado.</p>
      </div>
    )
  }

  const currentVideo = selectedVideo || course.videoList?.[0] || null

  return (
    <div className="container mx-auto px-4 py-8">
      <Link href="/courses">
        <Button variant="ghost" className="mb-6 -ml-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar aos cursos
        </Button>
      </Link>

      <h1 className="text-3xl md:text-4xl font-bold mb-8">{course.title}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {currentVideo ? (
            <VideoPlayer video={currentVideo} />
          ) : (
            <div className="aspect-video bg-muted rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground">Nenhum vídeo disponível</p>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <VideoList videos={course.videoList || []} currentVideo={currentVideo} onVideoSelect={setSelectedVideo} />
          
        </div>
        <div className="lg:col-span-2">
        <VideoReviewsList currentVideo={currentVideo.externalId} />
        </div>
      
      </div>
    </div>
  )
}
