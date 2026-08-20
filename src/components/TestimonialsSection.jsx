import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../data/content'
import { Sparkles, Star, CheckCircle2, Instagram } from './Icons'

export default function TestimonialsSection() {
  return (
    <section id="depoimentos" className="relative overflow-hidden bg-[#0f0e0d] py-28 text-white lg:py-36">
      {/* Background glow */}
      <div className="pointer-events-none absolute bottom-1/4 left-1/3 h-96 w-96 rounded-full bg-rose-600/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-rose-400/30 bg-rose-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-rose-300">
            <Sparkles className="h-3 w-3" />
            <span>Vozes da Comunidade</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Quem experimenta sente a diferença
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
            De médicos nutrólogos e chefs premiados a apaixonados por bem-estar. Descubra o que estão falando sobre o nosso ritual vivo.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TESTIMONIALS.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>

                <p className="mt-4 text-xs sm:text-sm text-stone-300 leading-relaxed italic">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-amber-400/40"
                />
                <div className="flex flex-col">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-white">{review.name}</span>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <span className="text-[11px] text-stone-400">{review.role}</span>
                  <span className="text-[10px] text-amber-400/80 mt-0.5">❤️ Sabor: {review.favorite}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram / Community Callout */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 backdrop-blur-md text-xs font-medium text-stone-300">
            <Instagram className="h-4 w-4 text-pink-400" />
            <span>Compartilhe o seu momento com a hashtag <strong className="text-white">#QuintessenciaViva</strong> e marque <strong className="text-white">@quintessencia.kombucha</strong></span>
          </div>
        </div>
      </div>
    </section>
  )
}
