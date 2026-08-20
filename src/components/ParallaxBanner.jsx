import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Quote } from './Icons'

export default function ParallaxBanner() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const yText = useTransform(scrollYProgress, [0, 1], [-40, 40])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.5, 1, 1, 0.5])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-gradient-to-b from-[#100f0e] via-[#1a1714] to-[#0e0d0c] py-28 text-white lg:py-36"
    >
      {/* Dynamic glow circles moving with scroll */}
      <motion.div
        style={{ y: yText }}
        className="pointer-events-none absolute -top-20 left-1/3 h-96 w-96 rounded-full bg-amber-500/20 blur-[140px]"
      />
      <motion.div
        style={{ y: yText }}
        className="pointer-events-none absolute -bottom-20 right-1/4 h-96 w-96 rounded-full bg-rose-500/15 blur-[150px]"
      />

      <div className="mx-auto max-w-5xl px-6 text-center sm:px-8 relative z-10">
        <motion.div style={{ scale, opacity }} className="flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-amber-400 backdrop-blur-md mb-6">
            <Quote className="h-6 w-6" />
          </div>

          <span className="font-display text-xs font-semibold tracking-[0.3em] uppercase text-amber-400 mb-4">
            Manifesto Quintessência
          </span>

          <blockquote className="font-display text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl leading-tight text-stone-100">
            &ldquo;A natureza não tem pressa. A verdadeira alquimia leva tempo. Cada garrafa é um convite para você desacelerar e brindar à vida que pulsa.&rdquo;
          </blockquote>

          <div className="mt-8 flex items-center gap-3">
            <div className="h-[1px] w-12 bg-amber-400/40" />
            <span className="text-xs font-semibold tracking-wider text-stone-400 uppercase">
              Mestres Fermentadores Quintessência
            </span>
            <div className="h-[1px] w-12 bg-amber-400/40" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
