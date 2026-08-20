import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FAQS } from '../data/content'
import { HelpCircle, ChevronDown, MessageCircle } from './Icons'

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx)
  }

  return (
    <section id="faq" className="relative overflow-hidden bg-[#100f0e] py-28 text-white lg:py-36">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-amber-500/10 blur-[130px]" />

      <div className="mx-auto max-w-4xl px-6 sm:px-8 relative z-10">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <HelpCircle className="h-3 w-3" />
            <span>Tire Suas Dúvidas</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Perguntas Frequentes
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base">
            Tudo o que você precisa saber sobre conservação, consumo, ingredientes e benefícios.
          </p>
        </div>

        {/* Accordions */}
        <div className="mt-12 space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-white/10 bg-stone-900/60 backdrop-blur-xl transition-colors hover:border-amber-400/30"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left cursor-pointer gap-4"
                >
                  <span className="font-display text-base sm:text-lg font-bold text-white">
                    {faq.question}
                  </span>
                  <div
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/10 text-stone-300 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-amber-400 text-stone-950' : ''
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-6 sm:px-6 text-xs sm:text-sm text-stone-300 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* WhatsApp Support Callout */}
        <div className="mt-12 text-center">
          <p className="text-xs text-stone-400">
            Ainda tem dúvidas? Fale diretamente com nossos especialistas em fermentação:
          </p>
          <a
            href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20tenho%20uma%20d%C3%BAvida%20sobre%20as%20kombuchas%20Quintessencia"
            target="_blank"
            rel="noreferrer"
            className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-5 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20 transition-all"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chamar no WhatsApp Oficial</span>
          </a>
        </div>
      </div>
    </section>
  )
}
