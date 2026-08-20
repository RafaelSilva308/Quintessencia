import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { BRAND_STATS } from '../data/content'
import pitayaImg from '../assets/bottles/Pitaya.jpeg'
import { Sparkles, Leaf, ArrowRight, Heart } from './Icons'

export default function AboutSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const yBg = useTransform(scrollYProgress, [0, 1], [-60, 60])
  const yCard = useTransform(scrollYProgress, [0, 1], [40, -40])
  const rotateImg = useTransform(scrollYProgress, [0, 1], [-2, 3])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.6, 1, 1, 0.7])

  return (
    <section
      id="sobre"
      ref={containerRef}
      className="relative overflow-hidden bg-[#0e0d0c] py-28 text-white lg:py-36"
    >
      {/* Background Parallax Orbs & Grid */}
      <motion.div
        style={{ y: yBg }}
        className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-amber-600/10 blur-[120px]"
      />
      <motion.div
        style={{ y: yCard }}
        className="pointer-events-none absolute -bottom-20 right-10 h-[450px] w-[450px] rounded-full bg-rose-600/10 blur-[140px]"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Parallax Image Composition */}
          <motion.div
            style={{ opacity }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame Glow */}
              <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-amber-500/20 via-rose-500/20 to-transparent blur-xl opacity-70" />

              {/* Main Image */}
              <motion.div
                style={{ rotate: rotateImg }}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-2xl border border-white/10 shadow-2xl bg-stone-900"
              >
                <img
                  src={pitayaImg}
                  alt="Alquimia Quintessência Kombucha"
                  className="h-[460px] w-full object-cover sm:h-[520px] transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md text-amber-300">
                    <Sparkles className="h-3 w-3" />
                    Arte da Fermentação
                  </span>
                  <p className="font-display mt-2 text-xl font-bold text-white sm:text-2xl">
                    Cada garrafa é um ecossistema vivo.
                  </p>
                </div>
              </motion.div>

              {/* Floating Parallax Badge 1 */}
              <motion.div
                style={{ y: yCard }}
                className="absolute -bottom-6 -left-4 sm:-left-8 rounded-2xl border border-white/15 bg-stone-900/90 p-4 shadow-2xl backdrop-blur-xl max-w-[220px]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
                    <Leaf className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">100% Viva</h4>
                    <p className="text-[11px] text-stone-400">Nunca pasteurizada, vida microbiana intacta.</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating Parallax Badge 2 */}
              <motion.div
                style={{ y: yBg }}
                className="absolute -top-6 -right-4 sm:-right-6 rounded-2xl border border-white/15 bg-stone-900/90 p-4 shadow-2xl backdrop-blur-xl hidden sm:block"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-400">
                    <Heart className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-display text-lg font-bold text-white">+1 Bilhão</span>
                    <p className="text-[11px] text-stone-400">Probióticos ativos por dose</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Narrative Copy */}
          <div className="flex flex-col lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-amber-300 uppercase">
                <Sparkles className="h-3 w-3" />
                <span>Nossa Essência & Filosofia</span>
              </div>

              <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl leading-tight">
                A união entre a sabedoria milenar e a botânica viva brasileira.
              </h2>

              <p className="mt-6 text-base text-stone-300 sm:text-lg leading-relaxed font-normal">
                Na <span className="font-semibold text-white">Quintessência</span>, acreditamos que a verdadeira vitalidade não vem de fórmulas sintéticas ou processos acelerados pela indústria. Vem do respeito sagrado ao tempo da natureza.
              </p>

              <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
                Utilizamos chás orgânicos nobres, uma cultura mãe (SCOBY) cultivada com pureza absoluta por gerações e frutas reais colhidas no ponto ideal por produtores agroecológicos do Brasil. O resultado é um elixir vivo, deliciosamente efervescente e transformador para o seu corpo e mente.
              </p>

              {/* Stats Grid */}
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
                {BRAND_STATS.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                    className="rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:border-amber-400/30 hover:bg-white/[0.06]"
                  >
                    <span className="font-display text-2xl font-bold text-amber-400 sm:text-3xl">
                      {stat.number}
                    </span>
                    <h4 className="mt-1 text-xs font-semibold text-white uppercase tracking-wider">
                      {stat.label}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-stone-400">
                      {stat.detail}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Section CTA */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#processo"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-amber-300 hover:text-amber-200 transition-colors group"
                >
                  <span>Conheça nosso ritual de fermentação</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
