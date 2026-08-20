import { motion } from 'framer-motion'
import { Sparkles, Zap, ShieldCheck, Leaf, Flame, HeartHandshake, Check } from './Icons'
import { BENEFITS } from '../data/content'

const ICON_MAP = {
  Sparkles,
  Zap,
  ShieldCheck,
  Leaf,
  Flame,
  HeartHandshake,
}

export default function BenefitsSection() {
  return (
    <section id="beneficios" className="relative overflow-hidden bg-[#0c0b0a] py-28 text-white lg:py-36">
      {/* Glow Orbs */}
      <div className="pointer-events-none absolute top-1/3 left-10 h-96 w-96 rounded-full bg-emerald-600/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-96 w-96 rounded-full bg-amber-600/10 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
            <Sparkles className="h-3 w-3" />
            <span>Saúde Integral & Vitalidade</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Por que o seu corpo vai amar Quintessência?
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
            Mais do que uma bebida refrescante: uma dose diária de equilíbrio celular, imunidade reforçada e saúde gastrointestinal comprovada.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-white/[0.01] p-8 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:shadow-2xl"
              >
                {/* Accent glow corner */}
                <div
                  className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ backgroundColor: item.color }}
                />

                <div className="flex flex-col h-full justify-between">
                  <div>
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: `${item.color}20`, color: item.color }}
                    >
                      <Icon className="h-7 w-7" />
                    </div>

                    <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-stone-400">
                      {item.subtitle}
                    </span>

                    <h3 className="font-display mt-2 text-xl font-bold text-white sm:text-2xl group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm text-stone-300 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs font-semibold text-stone-400 group-hover:text-white transition-colors">
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Benefício clinicamente estudado</span>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Highlight Banner Pill */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 rounded-2xl border border-amber-400/20 bg-amber-500/10 p-6 backdrop-blur-md sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-amber-400 text-stone-950 font-bold text-xl">
              🌿
            </div>
            <div>
              <h4 className="font-display text-lg font-bold text-white sm:text-xl">
                Menos de 35 kcal por garrafa de 300 ml
              </h4>
              <p className="text-xs sm:text-sm text-stone-300 mt-0.5">
                Substitua refrigerantes, energéticos e bebidas alcoólicas por uma opção viva, probiótica e extraordinariamente deliciosa.
              </p>
            </div>
          </div>

          <a
            href="#kits"
            className="shrink-0 rounded-full bg-amber-400 px-6 py-3 text-xs font-bold uppercase tracking-wider text-stone-950 transition-all hover:bg-amber-300 hover:scale-105 shadow-lg shadow-amber-400/15"
          >
            Quero Começar Hoje
          </a>
        </motion.div>
      </div>
    </section>
  )
}
