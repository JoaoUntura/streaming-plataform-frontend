"use client"

import { useEffect, useRef } from "react"
import Hls from "hls.js"
import { Card } from "@/components/ui/card"
import type { Video } from "@/lib/types"

interface VideoPlayerProps {
  video: Video
}

export function VideoPlayer({ video }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const hlsRef = useRef<Hls | null>(null)

  useEffect(() => {
    if (!videoRef.current || !video.manifestId) return

    const manifestUrl = `http://localhost:8080/file/manifest?manifestId=${video.manifestId}`

    if (Hls.isSupported()) {
      const hls = new Hls({
        enableWorker: true,
        lowLatencyMode: true,
        xhrSetup: function (xhr, url) {
          xhr.withCredentials = true 
        },
      })

      hls.loadSource(manifestUrl)
      hls.attachMedia(videoRef.current)

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        console.log("[v0] HLS manifest loaded successfully")
      })

      hls.on(Hls.Events.ERROR, (event, data) => {
        console.error("[v0] HLS error:", data)
      })

      hlsRef.current = hls

      return () => {
        hls.destroy()
      }
    } else if (videoRef.current.canPlayType("application/vnd.apple.mpegurl")) {
      videoRef.current.src = manifestUrl
    }
  }, [video.manifestId])

  const thumbnailUrl = video.thumbNailId
    ? `http://localhost:8080/file/image?thumbNailId=${video.thumbNailId}`
    : "/video-thumbnail.png"

  return (
    <Card className="overflow-hidden bg-black">
      <div className="relative aspect-video">
        <video ref={videoRef} controls className="w-full h-full aspect-video" poster={thumbnailUrl}>
          Seu navegador não suporta reprodução de vídeo.
        </video>
      </div>
      <div className="p-4">
        <h2 className="text-xl text-white font-semibold">{video.title || "Vídeo sem título"}</h2>
      </div>
    </Card>
  )
}
