"use client"

import { Card, CardContent } from "@/components/ui/card"
import { PlayCircle } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Video } from "@/lib/types"

interface VideoListProps {
  videos: Video[]
  currentVideo: Video | null
  onVideoSelect: (video: Video) => void
}

export function VideoList({ videos, currentVideo, onVideoSelect }: VideoListProps) {
  if (videos.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground text-center">Nenhum vídeo disponível</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="font-semibold mb-4">Conteúdo do Curso</h3>
        <div className="space-y-2">
          {videos.map((video, index) => {
            const isActive = currentVideo?.externalId === video.externalId
            const thumbnailUrl = video.thumbNailId
              ? `http://localhost:8080/file/image?thumbNailId=${video.thumbNailId}`
              : "/video-thumbnail.png"

            return (
              <button
                key={video.externalId}
                onClick={() => onVideoSelect(video)}
                className={cn(
                  "w-full flex gap-3 p-3 rounded-lg transition-all hover:bg-accent",
                  isActive && "bg-accent border-2 border-primary",
                )}
              >
                <div className="relative flex-shrink-0 w-24 h-16 rounded overflow-hidden bg-muted">
                  <img
                    src={thumbnailUrl || "/placeholder.svg"}
                    alt={video.title || "Video thumbnail"}
                    className="object-cover w-full h-full"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    {isActive ? (
                      <PlayCircle className="w-6 h-6 text-primary fill-primary" />
                    ) : (
                      <PlayCircle className="w-6 h-6 text-white" />
                    )}
                  </div>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium line-clamp-2">
                    {index + 1}. {video.title || "Vídeo sem título"}
                  </p>
                </div>
              </button>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
