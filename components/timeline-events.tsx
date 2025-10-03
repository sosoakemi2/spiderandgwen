import { Gift, Heart, Clock, MessageCircle, Calendar } from "lucide-react"

export function TimelineEvents() {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#1a0a0f] via-[#0f0a0f] to-[#1a0a0f]" />

      {/* Primeiros Meses Section */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Primeiros Meses</h2>
          <p className="text-gray-400 text-lg">Descobrindo o amor a cada dia</p>
        </div>

        {/* Timeline */}
        <div className="space-y-32">
          {/* First Conversation */}
          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16">
            {/* Vertical line above */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-20 bg-gradient-to-b from-transparent to-coral-500/30 md:left-auto md:right-1/2 md:translate-x-0 md:mr-8" />

            {/* Content card */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">PRIMEIRA CONVERSA</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Conversamos por horas sobre tudo e nada.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Descobri que você prefere muitas coisas opostas às minhas, mas, ao mesmo tempo, somos muito iguais. O
                seu jeito de ver o mundo é único e encantador.
              </p>
            </div>

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                <MessageCircle className="w-8 h-8 text-coral-400" />
              </div>
              {/* Vertical line below */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-32 bg-gradient-to-b from-coral-500/30 to-transparent" />
            </div>

            <div className="w-full md:w-1/2 relative">
              <img
                src="/images/spiderman-2.png"
                alt="Spider-Man"
                className="w-64 lg:w-80 h-auto mx-auto md:ml-auto"
              />
            </div>
          </div>

          {/* First Gift */}
          <div className="relative flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16">
            {/* Content card */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">SEMANA 1 · PRIMEIRA CARTINHA</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">primeira cartinha</h3>
              <p className="text-gray-400 leading-relaxed">
                Ali entendi que você presta atenção nos detalhes que me fazem sorrir.
              </p>
            </div>

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                <Gift className="w-8 h-8 text-coral-400" />
              </div>
              {/* Vertical line below */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-32 bg-gradient-to-b from-coral-500/30 to-transparent" />
            </div>

            <div className="hidden md:block md:w-1/2" />
          </div>

          {/* First I Love You */}
          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16">
            {/* Content card */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">SEMANA 3 · PRIMEIRO "EU TE AMO"</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Eu sou completamente apaixonada por você
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Quando você disse que me amava, que gostava de mim… foi como se o mundo tivesse parado. Naquele
                instante, tive a maior certeza da minha vida: eu te amo incondicionalmente. Você é a minha maior
                certeza.
              </p>
            </div>

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                <Heart className="w-8 h-8 text-coral-400 fill-coral-400" />
              </div>
            </div>

            <div className="hidden md:block md:w-1/2" />
          </div>

          {/* Hoje Section */}
          <div className="text-center mb-20 mt-32">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Hoje</h2>
            <p className="text-gray-400 text-lg">Continuo escolhendo você</p>
          </div>

          {/* Plans */}
          <div className="relative flex flex-col md:flex-row items-center gap-8 md:gap-16">
            {/* Vertical line above */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-px h-20 bg-gradient-to-b from-transparent to-coral-500/30 md:left-auto md:right-1/2 md:translate-x-0 md:mr-8" />

            {/* Content card */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">PLANOS</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Falamos sobre futuros e mapas compartilhados.
              </h3>
              <p className="text-gray-400 leading-relaxed">
                Temos sonhos interligados por uma teia que só fica mais forte.
              </p>
            </div>

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                <Clock className="w-8 h-8 text-coral-400" />
              </div>
              {/* Vertical line below */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-32 bg-gradient-to-b from-coral-500/30 to-transparent" />
            </div>

            <div className="hidden md:block md:w-1/2" />
          </div>

          {/* Routine */}
          <div className="relative flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16">
            <div className="w-full md:w-1/2 relative">
              <img
                src="/images/spiderman-1.png"
                alt="Spider-Man web-slinging"
                className="w-64 lg:w-80 h-auto mx-auto md:mr-auto"
              />
            </div>

            {/* Content card */}
            <div className="w-full md:w-1/2 bg-gradient-to-br from-slate-900/50 to-slate-800/30 border border-slate-700/50 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-coral-400 text-sm font-medium tracking-widest mb-4">ROTINA</p>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Transformamos o comum em superpoder.</h3>
              <p className="text-gray-400 leading-relaxed">
                Nas piadas internas e nos abraços inesperados, encontro meu refúgio diário.
              </p>
            </div>

            {/* Icon */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 rounded-full border-2 border-coral-500/50 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center">
                <Calendar className="w-8 h-8 text-coral-400" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
