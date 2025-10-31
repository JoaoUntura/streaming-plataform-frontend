import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ApolloProviderWrapper } from "@/lib/apollo-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Learn.Dev - Plataforma de Cursos",
  description: "Aprenda no seu ritmo com cursos de alta qualidade",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ApolloProviderWrapper>{children}</ApolloProviderWrapper>
      </body>
    </html>
  )
}
