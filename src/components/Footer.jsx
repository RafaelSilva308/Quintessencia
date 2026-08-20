import { motion } from 'framer-motion'
import { Sparkles, ArrowUp, Instagram, MessageCircle, Heart, ShieldCheck, Leaf, Award } from './Icons'

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-[#0a0909] text-white pt-20 pb-12 border-t border-white/10">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 h-80 w-[600px] rounded-full bg-amber-500/5 blur-[160px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Top brand row */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 pb-16 border-b border-white/10">
          {/* Brand Col */}
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col">
            <a href="#" className="flex items-center gap-2.5 group">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-stone-950">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold tracking-tight text-white">
                  Quintessência
                </span>
                <span className="text-[10px] tracking-[0.25em] uppercase text-stone-400 font-sans -mt-1">
                  Kombucha Viva & Botânica
                </span>
              </div>
            </a>

            <p className="mt-4 text-xs sm:text-sm text-stone-400 leading-relaxed max-w-sm">
              Cultivando a alquimia entre bactérias e leveduras benéficas, chás nobres e frutas agroecológicas para levar vida autêntica ao seu dia a dia.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-stone-300 hover:bg-amber-400 hover:text-stone-950 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/5 text-stone-300 hover:bg-emerald-400 hover:text-stone-950 transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Links Col 1 */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-4">
              Navegação
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#sabores" className="hover:text-white transition-colors">Nossos Sabores</a>
              </li>
              <li>
                <a href="#sobre" className="hover:text-white transition-colors">Sobre a Quintessência</a>
              </li>
              <li>
                <a href="#beneficios" className="hover:text-white transition-colors">Benefícios & Saúde</a>
              </li>
              <li>
                <a href="#processo" className="hover:text-white transition-colors">Processo Artesanal</a>
              </li>
              <li>
                <a href="#kits" className="hover:text-white transition-colors">Loja Online & Kits</a>
              </li>
            </ul>
          </div>

          {/* Links Col 2 */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-4">
              Comunidade & Parcerias
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <a href="#depoimentos" className="hover:text-white transition-colors">Opiniões de Especialistas</a>
              </li>
              <li>
                <a href="#onde-encontrar" className="hover:text-white transition-colors">Onde Encontrar / Lojas</a>
              </li>
              <li>
                <a href="https://wa.me/5511999999999" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Revenda Quintessência (B2B)
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">Perguntas Frequentes (FAQ)</a>
              </li>
            </ul>
          </div>

          {/* Trust Seals Col */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <h4 className="font-display text-xs font-bold uppercase tracking-[0.2em] text-amber-400 mb-4">
                Compromissos
              </h4>
              <div className="grid grid-cols-2 gap-3 text-[11px] text-stone-300">
                <div className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                  <Leaf className="h-4 w-4 text-emerald-400 shrink-0" />
                  <span>100% Orgânico</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                  <ShieldCheck className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>Não Pasteurizado</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                  <Award className="h-4 w-4 text-rose-400 shrink-0" />
                  <span>Fruta Real</span>
                </div>
                <div className="flex items-center gap-1.5 rounded-xl border border-white/5 bg-white/[0.02] p-2.5">
                  <Heart className="h-4 w-4 text-pink-400 shrink-0" />
                  <span>Sem Conservantes</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Quintessência Kombucha Viva. Todos os direitos reservados.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-stone-300 transition-colors">Termos & Privacidade</span>
            <span className="hover:text-stone-300 transition-colors">Políticas de Envio</span>

            {/* Scroll to Top button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={scrollToTop}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-stone-300 hover:bg-amber-400 hover:text-stone-950 transition-colors cursor-pointer"
              aria-label="Voltar ao topo"
            >
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
