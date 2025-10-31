"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { cn } from "@/lib/utils"
import type { VideoReview, VideoReviewInput } from "@/lib/types"
import { createVideoReview } from "@/lib/graphql/mutations"
import { useState, useEffect } from "react"
import { useMutation, useQuery } from "@apollo/client/react"
import { gql } from "@apollo/client"
import { Button } from "./ui/button"
import { Textarea } from "./ui/textarea"
import { Input } from "./ui/input"
import { Label } from "./ui/label"
import { Star, Loader2, MessageSquare, User } from "lucide-react"

interface VideoListProps {
  currentVideo: string | null
}
interface CreateVideoReviewMutationResult {
  createVideoReview: VideoReview
}

interface CreateVideoReviewMutationVariables {
  videoReview: VideoReviewInput
}

type GetVideoReviewsData = {
  getVideoReviews: {
    videosReviews: VideoReview[]
    hasNextPage: boolean
    endCursor: number
  }
}

export function VideoReviewsList({ currentVideo }: VideoListProps) {
  const [videoReview, setVideoReview] = useState<VideoReviewInput>({
    viewer: "",
    comment: "",
    rating: 5,
    videoExternalId: currentVideo || "",
  })
  const [hoveredRating, setHoveredRating] = useState<number | null>(null)

  const {
    data,
    loading: queryLoading,
    error: queryError,
    fetchMore,
    refetch,
  } = useQuery<GetVideoReviewsData>(
    gql`
      query GetVideoReviews($cursor: CursorSearch, $videoId: String!) {
        getVideoReviews(input: $cursor, videoId: $videoId) {
          videosReviews {
            externalId
            viewer
            comment
            rating
            userApp {
              externalId
              name
              picture
            }
          }
          hasNextPage
          endCursor
        }
      }
    `,
    {
      variables: { cursor: { first: 3 }, videoId: currentVideo },
    },
  )

  useEffect(() => {
    if (currentVideo) {
      refetch({ cursor: { first: 3 }, videoId: currentVideo })
    }
  }, [currentVideo])

  const [createVideoReviewMutation, { loading, error }] = useMutation<
    CreateVideoReviewMutationResult,
    CreateVideoReviewMutationVariables
  >(createVideoReview, {
    update(cache, { data }) {
      if (!data?.createVideoReview) return
      const newReview = data.createVideoReview

      cache.modify({
        fields: {
          getVideoReviews(existing = {}) {
            const alreadyExists = existing.videosReviews?.some(
              (r: VideoReview) => r.externalId === newReview.externalId,
            )

            if (alreadyExists) return existing

            return {
              ...existing,
              videosReviews: [newReview, ...(existing.videosReviews || [])],
            }
          },
        },
      })
    },
  })

  const changeVideoReview = (field: string, value: any) => {
    setVideoReview((prev) => ({ ...prev, [field]: value }))
  }
  console.log(queryError)
  const loadMore = async () => {
    const { endCursor } = data?.getVideoReviews || {}
    if (!endCursor) return

    await fetchMore({
      variables: {
        cursor: { first: 3, after: endCursor },
        videoId: currentVideo,
      },
    })
  }

  const handleSave = async () => {
    if ( !videoReview.comment.trim()) {
      return
    }

    try {
      videoReview.videoExternalId = currentVideo || ""
      const result = await createVideoReviewMutation({
        variables: { videoReview },
      })

      if (result.data && result.data?.createVideoReview) {
        setVideoReview((prev) => ({
          ...prev,
          viewer: "",
          comment: "",
          rating: 5,
        }))
      }
    } catch (err) {
      console.error("Erro na mutation:", err)
    }
  }

  const renderStars = (rating: number, interactive = false) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              "w-5 h-5 transition-all",
              interactive && "cursor-pointer hover:scale-110",
              star <= (interactive ? (hoveredRating ?? rating) : rating)
                ? "fill-yellow-400 text-yellow-400"
                : "fill-muted text-muted-foreground",
            )}
            onClick={() => interactive && changeVideoReview("rating", star)}
            onMouseEnter={() => interactive && setHoveredRating(star)}
            onMouseLeave={() => interactive && setHoveredRating(null)}
          />
        ))}
      </div>
    )
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="border-b bg-muted/30">
        <CardTitle className="flex items-center gap-2 text-xl">
          <MessageSquare className="w-5 h-5" />
          Avaliações do Vídeo
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6">
        <div className="mb-8 p-6 rounded-lg border-2 border-dashed border-muted-foreground/20 bg-muted/10 space-y-4">
          <h4 className="font-semibold text-lg flex items-center gap-2">
            <User className="w-5 h-5" />
            Deixe sua avaliação
          </h4>

          <div className="space-y-4">
           

            <div className="space-y-2">
              <Label htmlFor="comment" className="text-sm font-medium">
                Comentário
              </Label>
              <Textarea
                id="comment"
                placeholder="Compartilhe sua opinião sobre este vídeo..."
                value={videoReview.comment}
                onChange={(e) => changeVideoReview("comment", e.target.value)}
                className="min-h-[100px] resize-none transition-all focus:ring-2"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-medium">Avaliação ({videoReview.rating}/5)</Label>
              {renderStars(videoReview.rating, true)}
            </div>

            <Button
              onClick={handleSave}
              disabled={loading ||  !videoReview.comment.trim()}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Publicando...
                </>
              ) : (
                "Publicar Avaliação"
              )}
            </Button>

            {error && (
              <p className="text-sm text-destructive bg-destructive/10 p-3 rounded-md">
                Erro ao salvar avaliação. Tente novamente.
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-semibold text-lg">
            Todas as avaliações ({data?.getVideoReviews.videosReviews?.length || 0})
          </h4>

          {queryLoading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          )}

          {queryError && (
            <p className="text-sm text-destructive bg-destructive/10 p-4 rounded-md">Erro ao carregar avaliações.</p>
          )}

          <div className="space-y-4 max-h-[50vh] overflow-y-auto pr-2">
            {data?.getVideoReviews.videosReviews &&
              data?.getVideoReviews.videosReviews.map((review, index) => (
                <div
                  key={review.externalId || index}
                  className="p-4 rounded-lg border bg-card hover:shadow-md transition-all duration-200"
                >
                  <div className="flex gap-4">
                    <Avatar className="w-12 h-12 border-2">
                      <AvatarImage
                        src={review.userApp?.picture || "/placeholder.svg"}
                        alt={review.userApp?.name || review.viewer}
                      />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {review.userApp?.name
                          ? getInitials(review.userApp.name)
                          : review.viewer
                            ? getInitials(review.viewer)
                            : "AN"}
                      </AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-semibold text-base">{review.userApp?.name || review.viewer || "Anônimo"}</p>
                          {renderStars(review.rating)}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {review.comment || "Sem comentário"}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
          </div>

          {data?.getVideoReviews.hasNextPage && (
            <Button onClick={loadMore} variant="outline" className="w-full bg-transparent" disabled={queryLoading}>
              {queryLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Carregando...
                </>
              ) : (
                "Carregar mais avaliações"
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
