"use client"
import { ArrowUpRight, Music } from "lucide-react"

const moments = [
  {
    category: "Primeiros Momentos",
    title: "Nosso primeiro beijo",
    description:
      "Lembro que eu estava muito nervosa, mas foi incrível. A gente já tinha se apaixonado antes mesmo dos nossos corpos se encontrarem.",
    borderColor: "border-coral-500/50",
  },
  {
    category: "Primeiros Momentos",
    title: "Nosso primeiro “eu te amo”",
    description:
      "Aquele dia foi perfeito, meu amor. O céu estava lindo, tudo parecia um filme. Naquela tarde, eu tive a certeza de que queria você na minha vida para sempre e que queria muito te namorar",
    borderColor: "border-teal-500/50",
  },
  {
    category: "Pequenos Gestos",
    title: "Cartinhas",
    description:
      "Eu amo quando você escreve para mim, meu amor. Me sinto tão especial! Amo os seus bilhetinhos do dia a dia. Você me faz sentir como a garota mais especial do mundo. Cada palavra sua é como um abraço em forma de letra, guardo tudo com muito carinho, porque cada detalhe vindo de você é precioso para mim.",
    borderColor: "border-coral-500/50",
  },
  {
    category: "Nossos Dias Juntos",
    title: "Nossos dates",
    description:
      "Eu definitivamente amo passar o dia com você, meu amor. Mesmo que eu não seja das melhores em fazer coisas manuais, gosto muito de tentar, e adoro ver o quanto você é boa nessas coisas e como se esforça. Amo ficar o dia todo com você, amo passar horas conversando e rindo juntas. Cada momento ao seu lado se torna especial, cada detalhe pequeno vira memória que guardo com carinho. Estar com você me faz sentir completa, e mesmo nas coisas simples, eu encontro uma felicidade imensa ao seu lado.",
    borderColor: "border-teal-500/50",
  },
]

export function SpecialMoments() {
  const scrollToFinal = () => {
    document.getElementById("final")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0506] via-[#0f0a0f] to-[#0a0506]" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-16">
          <div>
            <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">MOMENTOS ESPECIAIS</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Cenas que quero guardar para sempre</h2>
          </div>
        </div>

        {/* Moments Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {moments.map((moment, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br from-slate-900/50 to-slate-800/30 border-2 ${moment.borderColor} rounded-3xl p-8 backdrop-blur-sm hover:border-coral-400/70 transition-all duration-300`}
            >
              <p className="text-gray-400 text-sm font-medium tracking-widest mb-4">{moment.category}</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">{moment.title}</h3>
              <p className="text-gray-400 leading-relaxed">{moment.description}</p>
            </div>
          ))}
        </div>

        {/* Spotify music section below the moments grid */}
        <div className="mt-12">
          <a
            href="https://open.spotify.com/intl-pt/track/2o2xhyri4aJUtgMGkf5P0J?si=8d5f8d76c5e54b34"
            target="_blank"
            rel="noopener noreferrer"
            className="group block bg-gradient-to-br from-slate-900/50 to-slate-800/30 border-2 border-coral-500/50 rounded-3xl p-8 backdrop-blur-sm hover:border-coral-400 hover:shadow-2xl hover:shadow-coral-500/20 transition-all duration-300"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-coral-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-coral-500/30 transition-colors">
                <Music className="w-6 h-6 text-coral-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 group-hover:text-coral-400 transition-colors">
                  Primeira música que eu escutei pensando em você
                </h3>
                <p className="text-gray-400 leading-relaxed text-lg">
                  De repente todas as músicas de amor se tornaram sobre você
                </p>
                <div className="mt-4 flex items-center gap-2 text-coral-400 text-sm font-medium">
                  <span>Ouvir no Spotify</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>
          </a>
        </div>

        {/* Floating action button */}
        <div className="fixed bottom-8 right-8 z-50">
          <button
            onClick={scrollToFinal}
            className="w-16 h-16 rounded-full bg-coral-500 hover:bg-coral-600 text-white shadow-2xl shadow-coral-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110"
          >
            <ArrowUpRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </section>
  )
}
