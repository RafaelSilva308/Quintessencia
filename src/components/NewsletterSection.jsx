import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Check, Copy, ArrowRight, Gift } from './Icons'
import { useCart } from '../context/useCart'

export default function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [copied, setCopied] = useState(false)
  const { applyCoupon, setIsOpen } = useCart()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) return
    setSubmitted(true)
    applyCoupon('PRIMEIRACOMPRA10')
  }

  const handleCopy = () => {
    navigator.clipboard?.writeText('PRIMEIRACOMPRA10')
    setCopied(true)
    setTimeout(() => setCopied(false), 2500)
  }

  return (
    <section className="relative overflow-hidden bg-[#0c0b0a] py-20 text-white lg:py-28 border-t border-white/10">
      {/* Background glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[450px] w-[700px] rounded-full bg-amber-500/10 blur-[150px]" />

      <div className="mx-auto max-w-5xl px-6 sm:px-8 relative z-10">
        <div className="relative overflow-hidden rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-950/40 via-stone-900/90 to-stone-950 p-8 shadow-2xl backdrop-blur-2xl sm:p-12 lg:p-16 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Gift className="h-3.5 w-3.5" />
            <span>Clube Quintessência</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ganhe 10% OFF no seu primeiro ritual
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm text-stone-300 sm:text-base leading-relaxed">
            Cadastre seu melhor e-mail para receber cupons exclusivos, lançamentos de edições sazonais limitadas e guias de saúde digestiva.
          </p>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-stone-400" />
                <input
                  type="email"
                  required
                  placeholder="Seu melhor e-mail..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-full border border-white/20 bg-black/50 py-3.5 pr-4 pl-11 text-xs sm:text-sm text-white placeholder-stone-400 backdrop-blur-md outline-none transition-colors focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-stone-950 transition-colors hover:bg-amber-300 cursor-pointer shadow-lg shadow-amber-400/20"
              >
                <span>Resgatar 10%</span>
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mx-auto mt-8 max-w-md rounded-2xl border border-emerald-400/40 bg-emerald-950/40 p-5 backdrop-blur-md"
            >
              <div className="flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
                <Check className="h-5 w-5" />
                <span>Cupom ativado com sucesso!</span>
              </div>
              <p className="mt-1 text-xs text-stone-300">
                Use o código abaixo no checkout ou finalize sua compra:
              </p>

              <div className="mt-3 flex items-center justify-between rounded-xl bg-black/60 px-4 py-2.5 border border-white/10">
                <span className="font-mono text-sm font-bold text-amber-400 tracking-wider">
                  PRIMEIRACOMPRA10
                </span>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1 text-xs text-stone-300 hover:text-white font-medium cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Copiado!' : 'Copiar'}</span>
                </button>
              </div>

              <button
                onClick={() => setIsOpen(true)}
                className="mt-4 w-full rounded-xl bg-amber-400 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-950 hover:bg-amber-300 transition-colors"
              >
                Ir para o Carrinho com Desconto
              </button>
            </motion.div>
          )}

          <p className="mt-4 text-[11px] text-stone-500">
            Respeitamos sua privacidade. Cancele a inscrição quando quiser com 1 clique.
          </p>
        </div>
      </div>
    </section>
  )
}
