import { Sparkles, Leaf, ShieldCheck, Heart, Zap, Award, Droplet } from './Icons'

const MARQUEE_ITEMS = [
  { icon: Leaf, text: '100% Orgânico & Cru' },
  { icon: ShieldCheck, text: 'Zero Conservantes Artificiais' },
  { icon: Sparkles, text: '+1 Bilhão de Probióticos Vivos' },
  { icon: Award, text: 'Fermentação Ancestral de 21 Dias' },
  { icon: Droplet, text: 'Frutas Reais Prensadas a Frio' },
  { icon: Heart, text: 'Saúde & Equilíbrio Intestinal' },
  { icon: Zap, text: 'Energia Natural Sem Picos' },
]

export default function BrandMarquee() {
  return (
    <div className="relative z-20 w-full overflow-hidden bg-[#151413] py-5 border-y border-white/10">
      {/* Subtle edge shadow fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#151413] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#151413] to-transparent" />

      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.2em] text-stone-300">
        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
          const Icon = item.icon
          return (
            <div key={idx} className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-400/10 text-amber-400">
                <Icon className="h-3.5 w-3.5" />
              </span>
              <span className="text-white/90 hover:text-amber-300 transition-colors">
                {item.text}
              </span>
              <span className="h-1 w-1 rounded-full bg-stone-600 ml-4" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
