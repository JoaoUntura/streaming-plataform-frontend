"use client"

import { useState } from "react"
import { CourseList } from "@/components/admin/course-list"
import { CourseForm } from "@/components/admin/course-form"
import { VideoForm } from "@/components/admin/video-form"
import { Button } from "@/components/ui/button"
import { Plus, BookOpen } from "lucide-react"
import { Course } from "@/lib/types"
import { useQuery } from "@apollo/client/react"
import { GET_USER_COURSES } from "@/lib/graphql/queries"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";





export default function AdminPage() {
  const { data, loading, error } = useQuery<{ userApp: any }>(GET_USER_COURSES)
  const [showCourseForm, setShowCourseForm] = useState(false)
  const [showVideoForm, setShowVideoForm] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null)
  const [editingCourse, setEditingCourse] = useState<Course | null>(null)

  const handleEditCourse = (course: Course) => {
    setEditingCourse(course)
    setShowCourseForm(true)
  }

  const handleAddVideo = (course: Course) => {
    setSelectedCourse(course)
    setShowVideoForm(true)
  }

  const handleCloseForm = () => {
    setShowCourseForm(false)
    setShowVideoForm(false)
    setEditingCourse(null)
    setSelectedCourse(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Carregando cursos...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center text-destructive">
          <p className="text-lg font-semibold">Erro ao carregar cursos</p>
          <p className="text-sm">{error.message}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
        <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2 w-full">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">L</span>
            </div>
            <a href="/" className="text-xl font-semibold">Learn.Dev</a>
            {!loading && data &&
            <div className="flex justify-center items-center gap-2 ml-auto mr-10">
                <Avatar className="w-12 h-12 border-2">
                      <AvatarImage
                        src={data.userApp?.picture || "/placeholder.svg"}
                        alt={data.userApp?.name }
                      />
                      <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                        {data.userApp?.name }
                        
                      </AvatarFallback>
                    </Avatar>
             
            <span className="text-xl font-semibold">{data.userApp.name}</span>
            </div>
            }
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/courses" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Cursos
            </a>
            
            <a href="/creator" className="text-sm font-medium hover:text-primary transition-colors" >
              Publicar 
            </a>
          </nav>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
                <BookOpen className="h-8 w-8" />
                Painel Administrativo
              </h1>
              <p className="text-muted-foreground mt-1">Gerencie seus cursos e vídeos</p>
            </div>
            <Button onClick={() => setShowCourseForm(true)} size="lg" className="w-full sm:w-auto">
              <Plus className="h-5 w-5 mr-2" />
              Novo Curso
            </Button>
          </div>
        </div>

        {/* Course Form Modal */}
        {showCourseForm && <CourseForm course={editingCourse} onClose={handleCloseForm} onSuccess={handleCloseForm} />}

        {/* Video Form Modal */}
        {showVideoForm && selectedCourse && (
          <VideoForm course={selectedCourse} onClose={handleCloseForm} onSuccess={handleCloseForm} />
        )}

        {/* Course List */}
        <CourseList
          courses={data?.userApp?.courses || []}
          onEditCourse={handleEditCourse}
          onAddVideo={handleAddVideo}
        />
      </div>
    </div>
  )
}
