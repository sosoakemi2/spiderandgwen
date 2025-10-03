"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export function TimelineHero() {
  const scrollToEvents = () => {
    document.getElementById("timeline-eventos")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#1a0a0a] via-[#2a1515] to-[#1a0a0a]">
      <div className="container mx-auto flex min-h-screen flex-col items-center justify-center px-6 py-20 text-center md:px-12">
        <div className="max-w-4xl space-y-8">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Linha do Tempo</p>
          <h1 className="text-balance font-sans text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl">
            Fases favoritas da nossa jornada
          </h1>
          <p className="mx-auto max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
            Cada momento com você é muito especial para mim, meu amor. Você é única.
          </p>
        </div>

        <Button
          size="icon"
          onClick={scrollToEvents}
          className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-primary shadow-2xl shadow-primary/30 transition-all hover:scale-110 hover:bg-primary/90 hover:shadow-primary/40"
        >
          <ArrowUpRight className="h-6 w-6 text-primary-foreground" />
        </Button>
      </div>
    </section>
  )
}
