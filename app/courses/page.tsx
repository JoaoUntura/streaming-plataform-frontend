"use client";
import { CoursesGrid } from "@/components/courses-grid"
import { GET_USER } from "@/lib/graphql/queries"
import { UserApp } from "@/lib/types"
import { useQuery } from "@apollo/client/react"
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import Image from "next/image"

export default function HomePage() {
  const {data, loading, error} = useQuery<{userApp:UserApp}>(GET_USER)
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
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
                        {data.userApp?.name && getInitials(data.userApp.name)}
                        
                      </AvatarFallback>
                    </Avatar>
             
            <span className="text-xl font-semibold">{data.userApp.name}</span>
            </div>
            }
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="/courses" className="text-sm font-medium hover:text-primary transition-colors">
              Cursos
            </a>
            
            <a href="/creator" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Publicar 
            </a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance leading-tight">
            Aprenda no seu ritmo com cursos de alta qualidade
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Acesse uma biblioteca completa de cursos em vídeo. Aprenda novas habilidades e avance na sua carreira com
            conteúdo profissional.
          </p>
        </div>

        <CoursesGrid />
      </main>
    </div>
  )
}
