"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function FinalCta() {
  const scrollToTop = () => {
    document.getElementById("nossa-historia")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative py-32 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0506] via-[#050305] to-black" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Heart icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm mb-12">
          <svg
            className="w-10 h-10 text-coral-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            <path d="M12 5.5c-1.5-2-4-2.5-6-1.5" strokeLinecap="round" />
            <path d="M12 5.5c1.5-2 4-2.5 6-1.5" strokeLinecap="round" />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 text-balance">
          Vamos continuar escrevendo essa história
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto text-balance">
          Obrigada por ser a mulher da minha vida. Eu te amo infinitamente, meu amor. Você merece o universo inteiro,
          todas as estrelas, todos os sonhos e toda a felicidade que este mundo pode oferecer. Eu te amo demais, mais do
          que palavras podem expressar, e cada dia ao seu lado só confirma que você é a minha maior alegria, o meu maior
          tesouro e a razão do meu sorriso.
        </p>

        {/* CTA Button */}
        <Button
          size="lg"
          onClick={scrollToTop}
          className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-coral-500/50 rounded-full px-8 py-6 text-lg transition-all duration-300 group"
        >
          Revisitar capítulos
          <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
        </Button>

        {/* Footer text */}
        <div className="mt-32 pt-12 border-t border-slate-800">
          <p className="text-gray-600 text-sm tracking-widest">
            PÁGINA DEDICADA À MINHA PARCEIRA FAVORITA · 2025 · COM AMOR..SOPHIA
          </p>
        </div>
      </div>
    </section>
  )
}
