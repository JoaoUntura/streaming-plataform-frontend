"use client"

import type React from "react"

import { useState, useRef } from "react"
import type { Course } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { X, Upload, Loader2, Video } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface VideoFormProps {
  course: Course
  onClose: () => void
  onSuccess: () => void
}

export function VideoForm({ course, onClose, onSuccess }: VideoFormProps) {
  const [title, setTitle] = useState("")
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [thumbnail, setThumbnail] = useState<File | null>(null)
  const [thumbnailPreview, setThumbnailPreview] = useState<string>("")
  const [loading, setLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const videoInputRef = useRef<HTMLInputElement>(null)
  const thumbnailInputRef = useRef<HTMLInputElement>(null)
  const { toast } = useToast()

  const handleVideoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setVideoFile(file)
    }
  }

  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setThumbnail(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setThumbnailPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!title.trim()) {
      toast({
        title: "Erro",
        description: "O título é obrigatório",
        variant: "destructive",
      })
      return
    }

    if (!videoFile) {
      toast({
        title: "Erro",
        description: "Selecione um arquivo de vídeo",
        variant: "destructive",
      })
      return
    }

    if (!thumbnail) {
      toast({
        title: "Erro",
        description: "A thumbnail é obrigatória",
        variant: "destructive",
      })
      return
    }

    setLoading(true)
    setUploadProgress(0)

    try {
      const formData = new FormData()
      formData.append("title", title)
      formData.append("courseId", course.externalId)
      formData.append("file", videoFile)
      formData.append("thumbNail", thumbnail)

      const response = await fetch("http://localhost:8080/upload/video", {
        method: "POST",
        body: formData,
        credentials: "include",
      })

      if (!response.ok) {
        throw new Error("Erro ao fazer upload do vídeo")
      }

      toast({
        title: "Sucesso!",
        description: "Vídeo adicionado com sucesso",
      })

      onSuccess()
    } catch (error) {
      toast({
        title: "Erro",
        description: error instanceof Error ? error.message : "Erro ao fazer upload",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
      setUploadProgress(0)
    }
  }

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-card border-b p-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold">Adicionar Vídeo</h2>
            <p className="text-sm text-muted-foreground mt-1">{course.title}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="space-y-2">
            <Label htmlFor="video-title">Título do Vídeo *</Label>
            <Input
              id="video-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Aula 1 - Introdução"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="video-file">Arquivo de Vídeo *</Label>
            <div className="flex flex-col gap-4">
              {videoFile && (
                <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
                  <Video className="h-5 w-5 text-primary" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{videoFile.name}</p>
                    <p className="text-xs text-muted-foreground">{(videoFile.size / (1024 * 1024)).toFixed(2)} MB</p>
                  </div>
                </div>
              )}
              <Input
                ref={videoInputRef}
                id="video-file"
                type="file"
                accept="video/*"
                onChange={handleVideoChange}
                className="hidden"
              />
              <Button type="button" variant="outline" onClick={() => videoInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                {videoFile ? "Alterar Vídeo" : "Selecionar Vídeo"}
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="video-thumbnail">Thumbnail do Vídeo *</Label>
            <div className="flex flex-col gap-4">
              {thumbnailPreview && (
                <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
                  <img
                    src={thumbnailPreview || "/placeholder.svg"}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <Input
                ref={thumbnailInputRef}
                id="video-thumbnail"
                type="file"
                accept="image/*"
                onChange={handleThumbnailChange}
                className="hidden"
              />
              <Button type="button" variant="outline" onClick={() => thumbnailInputRef.current?.click()}>
                <Upload className="h-4 w-4 mr-2" />
                {thumbnail ? "Alterar Thumbnail" : "Selecionar Thumbnail"}
              </Button>
            </div>
          </div>

          {loading && uploadProgress > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Fazendo upload...</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${uploadProgress}%` }} />
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 bg-transparent"
              disabled={loading}
            >
              Cancelar
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Enviando...
                </>
              ) : (
                <>Adicionar Vídeo</>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
