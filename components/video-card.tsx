import { Card, CardContent } from "@/components/ui/card"
import { PlayCircle } from "lucide-react"
import type { Video } from "@/lib/types"

interface VideoCardProps {
  video: Video
}

export function VideoCard({ video }: VideoCardProps) {
  const thumbnailUrl = video.thumbNailId
    ? `http://localhost:8080/file/image?thumbNailId=${video.thumbNailId}`
    : "/video-thumbnail.png"

  return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border bg-card">
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img
          src={thumbnailUrl || "/placeholder.svg"}
          alt={video.title || "Video thumbnail"}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <PlayCircle className="w-16 h-16 text-white" />
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-medium line-clamp-2 group-hover:text-primary transition-colors">
          {video.title || "Vídeo sem título"}
        </h3>
      </CardContent>
    </Card>
  )
}
