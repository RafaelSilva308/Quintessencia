import { motion } from 'framer-motion'
import { PROCESS_STEPS, COMPARISONS } from '../data/content'
import { Sparkles, Check, X, ShieldAlert } from './Icons'

export default function ProcessSection() {
  return (
    <section id="processo" className="relative overflow-hidden bg-[#100f0e] py-28 text-white lg:py-36">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute top-1/2 -left-20 h-[500px] w-[500px] rounded-full bg-amber-500/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3 w-3" />
            <span>Alquimia & Processo</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            O Ritual da Fermentação Viva
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
            Sem atalhos industriais, sem aditivos químicos. Acompanhe a jornada meticulosa que transforma água, chá nobre e frutas agroecológicas em uma experiência mágica.
          </p>
        </div>

        {/* 4 Steps Timeline Grid */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -6 }}
              className="relative flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/40 hover:bg-white/[0.06]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-bold text-amber-400/60">
                    {step.step}
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                    {step.tag}
                  </span>
                </div>

                <span className="mt-4 block text-xs font-bold uppercase tracking-widest text-stone-400">
                  {step.subtitle}
                </span>

                <h3 className="font-display mt-1 text-xl font-bold text-white">
                  {step.title}
                </h3>

                <p className="mt-3 text-xs text-stone-300 sm:text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-amber-300/80 font-medium">
                <span>Passo {idx + 1} de 4</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Comparison Matrix Table */}
        <div className="mt-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
              A Diferença Está no Que É Real
            </h3>
            <p className="mt-2 text-stone-400 text-xs sm:text-sm">
              Veja o comparativo transparente entre a Quintessência, bebidas industriais e refrigerantes convencionais.
            </p>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-stone-900/50 p-2 shadow-2xl backdrop-blur-xl">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <thead>
                <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-stone-400">
                  <th className="p-5 font-semibold">Critério / Propriedade</th>
                  <th className="p-5 font-bold text-amber-400 bg-amber-400/10 rounded-t-2xl">
                    ✨ Quintessência (Kombucha Viva)
                  </th>
                  <th className="p-5 font-semibold text-stone-300">Kombucha Industrial</th>
                  <th className="p-5 font-semibold text-rose-300">Refrigerante Comum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
                {COMPARISONS.map((row, i) => (
                  <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-5 font-medium text-stone-300">{row.feature}</td>
                    <td className="p-5 font-bold text-white bg-amber-400/[0.04]">
                      <div className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>{row.quintessencia}</span>
                      </div>
                    </td>
                    <td className="p-5 text-stone-400">
                      <div className="flex items-center gap-2">
                        <ShieldAlert className="h-4 w-4 text-stone-500 shrink-0" />
                        <span>{row.kombuchaIndustrial}</span>
                      </div>
                    </td>
                    <td className="p-5 text-rose-300/80">
                      <div className="flex items-center gap-2">
                        <X className="h-4 w-4 text-rose-500 shrink-0" />
                        <span>{row.refrigerante}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
