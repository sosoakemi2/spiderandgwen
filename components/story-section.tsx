"use client"

import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

export function StorySection() {
  const scrollToTimeline = () => {
    document.getElementById("linha-do-tempo")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#8B3A3A] via-[#4A1F1F] to-[#1a0a0a]">
      {/* Decorative lines */}
      <div className="absolute left-6 top-12 flex flex-col gap-3 md:left-12">
        <div className="h-1 w-24 rounded-full bg-primary md:w-32" />
        <div className="h-1 w-16 rounded-full bg-primary md:w-24" />
      </div>
      <div className="absolute right-6 top-12 h-1 w-32 rounded-full bg-primary md:right-12 md:w-48" />

      <div className="container mx-auto px-6 py-20 md:px-12 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-sm font-medium uppercase tracking-[0.3em] text-primary">Capítulo Especial</p>
              <h1 className="text-balance font-sans text-5xl font-bold leading-tight text-foreground md:text-6xl lg:text-7xl">
                NOSSA HISTÓRIA
              </h1>
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl">
                Fiz esta landing page para você. Quero que saiba que eu te amo demais, minha garota. Descubra a jornada
                épica de como nossos corações se encontraram e criaram a mais bela história de amor. Esta página é o
                nosso arquivo secreto.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                onClick={scrollToTimeline}
                className="group rounded-full bg-primary px-8 py-6 text-base font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
              >
                Ver fases favoritas
                <ArrowUpRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Button>
            </div>
          </div>

          {/* Right content - Illustration card */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a1515] to-[#1a0a0a] p-8 shadow-2xl md:p-12">
              <div className="relative aspect-square">
                <Image
                  src="/images/couple.png"
                  alt="Ilustração do casal"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
