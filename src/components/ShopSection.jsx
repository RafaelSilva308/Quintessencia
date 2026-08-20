import { useState } from 'react'
import { motion } from 'framer-motion'
import { KITS, PRODUCTS } from '../data/content'
import { useCart } from '../context/useCart'
import { Sparkles, Check, ShoppingBag, Truck, ShieldCheck, Gift, Plus, Minus } from './Icons'

export default function ShopSection() {
  const [activeTab, setActiveTab] = useState('kits') // 'kits' | 'custom'
  const [customCounts, setCustomCounts] = useState({
    abacaxi: 2,
    maracuja: 2,
    happiness: 2,
  })
  const { addToCart, setIsOpen } = useCart()

  const totalCustomBottles = Object.values(customCounts).reduce((a, b) => a + b, 0)
  const customSubtotal = PRODUCTS.reduce((acc, p) => acc + (customCounts[p.id] || 0) * p.price, 0)
  const customDiscount = totalCustomBottles >= 12 ? 0.2 : totalCustomBottles >= 6 ? 0.15 : 0
  const customFinalPrice = customSubtotal * (1 - customDiscount)

  const handleAddKit = (kit) => {
    addToCart({
      id: kit.id,
      title: kit.title,
      name: kit.title,
      price: kit.price,
      image: kit.image,
      quantity: 1,
      bottlesCount: kit.bottlesCount,
    })
    setIsOpen(true)
  }

  const handleAddCustomBox = () => {
    if (totalCustomBottles === 0) return
    addToCart({
      id: `custom-box-${Date.now()}`,
      title: `Caixa Personalizada (${totalCustomBottles} garrafas)`,
      name: `Caixa Personalizada (${totalCustomBottles} garrafas)`,
      price: customFinalPrice,
      image: PRODUCTS[0].image,
      quantity: 1,
      bottlesCount: totalCustomBottles,
      customBreakdown: `${customCounts.abacaxi}x Abacaxi, ${customCounts.maracuja}x Maracujá, ${customCounts.happiness}x Happiness`,
    })
    setIsOpen(true)
  }

  return (
    <section id="kits" className="relative overflow-hidden bg-[#0c0b0a] py-28 text-white lg:py-36">
      {/* Background radial glow */}
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-amber-500/10 blur-[180px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3 w-3" />
            <span>Loja & Kits Exclusivos</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Escolha seu Ritual Quintessência
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
            Receba suas garrafas vivas diretamente em sua casa em embalagens térmicas seguras que preservam o frescor e os probióticos.
          </p>

          {/* Mode Switcher */}
          <div className="mt-8 inline-flex rounded-full border border-white/15 bg-white/5 p-1.5 backdrop-blur-md">
            <button
              onClick={() => setActiveTab('kits')}
              className={`rounded-full px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'kits'
                  ? 'bg-amber-400 text-stone-950 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Kits Prontos com Desconto
            </button>
            <button
              onClick={() => setActiveTab('custom')}
              className={`rounded-full px-6 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 ${
                activeTab === 'custom'
                  ? 'bg-amber-400 text-stone-950 shadow-md'
                  : 'text-stone-300 hover:text-white'
              }`}
            >
              Monte Sua Caixa Personalizada
            </button>
          </div>
        </div>

        {/* Tab 1: Kits Prontos */}
        {activeTab === 'kits' && (
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {KITS.map((kit, idx) => (
              <motion.div
                key={kit.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -8 }}
                className={`relative flex flex-col justify-between rounded-3xl border p-8 backdrop-blur-2xl transition-all duration-300 ${
                  kit.popular
                    ? 'border-amber-400/50 bg-gradient-to-b from-amber-950/30 via-stone-900/80 to-stone-900/90 shadow-2xl shadow-amber-500/10 ring-1 ring-amber-400/40'
                    : 'border-white/10 bg-stone-900/60 hover:border-white/20'
                }`}
              >
                {/* Popular Badge */}
                {kit.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-stone-950 shadow-lg">
                    ⭐ Escolha Mais Popular
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-amber-300">
                      {kit.discountBadge}
                    </span>
                    <span className="text-xs font-medium text-stone-400">
                      {kit.bottlesCount} Garrafas
                    </span>
                  </div>

                  <div className="mt-6 flex h-44 items-center justify-center">
                    <img
                      src={kit.image}
                      alt={kit.title}
                      className="h-44 w-auto object-contain drop-shadow-[0_15px_25px_rgba(0,0,0,0.4)] transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3 className="font-display mt-4 text-2xl font-bold text-white">
                    {kit.title}
                  </h3>

                  <p className="mt-1 text-xs text-stone-400">
                    {kit.subtitle}
                  </p>

                  <div className="mt-5 flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold text-white">
                      R$ {kit.price.toFixed(2).replace('.', ',')}
                    </span>
                    {kit.originalPrice && (
                      <span className="text-sm text-stone-500 line-through">
                        R$ {kit.originalPrice.toFixed(2).replace('.', ',')}
                      </span>
                    )}
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-6 text-xs text-stone-300">
                    {kit.features.map((feat, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <Check className="h-4 w-4 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleAddKit(kit)}
                    className={`w-full flex items-center justify-center gap-2 rounded-2xl py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-lg ${
                      kit.popular
                        ? 'bg-amber-400 text-stone-950 hover:bg-amber-300 shadow-amber-400/20'
                        : 'bg-white/10 text-white hover:bg-white/20 border border-white/15'
                    }`}
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Adicionar à Sacola</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Tab 2: Custom Pack Builder */}
        {activeTab === 'custom' && (
          <div className="mt-16 overflow-hidden rounded-3xl border border-white/15 bg-stone-900/70 p-6 shadow-2xl backdrop-blur-2xl sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-center">
              {/* Flavor Quantities List */}
              <div className="flex flex-col gap-6 lg:col-span-7">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Monte a sua combinação perfeita
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-stone-400">
                    Escolha quantas garrafas deseja de cada sabor. Ganhe <span className="text-amber-400 font-bold">15% OFF</span> a partir de 6 garrafas e <span className="text-amber-400 font-bold">20% OFF + Frete Grátis</span> com 12 garrafas!
                  </p>
                </div>

                <div className="space-y-4">
                  {PRODUCTS.map((prod) => (
                    <div
                      key={prod.id}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.06]"
                    >
                      <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                        <img
                          src={prod.image}
                          alt={prod.name}
                          className="h-16 w-16 shrink-0 object-contain"
                        />
                        <div className="min-w-0">
                          <h4 className="font-display text-sm sm:text-base font-bold text-white">
                            {prod.name}
                          </h4>
                          <span className="text-xs text-stone-400">
                            R$ {prod.price.toFixed(2).replace('.', ',')} / garrafa
                          </span>
                        </div>
                      </div>

                      {/* Counter */}
                      <div className="flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-black/40 px-3 py-1.5">
                        <button
                          onClick={() =>
                            setCustomCounts((prev) => ({
                              ...prev,
                              [prod.id]: Math.max(0, (prev[prod.id] || 0) - 1),
                            }))
                          }
                          className="p-1 text-stone-400 hover:text-white transition-colors"
                          aria-label="Diminuir"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold text-white">
                          {customCounts[prod.id] || 0}
                        </span>
                        <button
                          onClick={() =>
                            setCustomCounts((prev) => ({
                              ...prev,
                              [prod.id]: (prev[prod.id] || 0) + 1,
                            }))
                          }
                          className="p-1 text-stone-400 hover:text-white transition-colors"
                          aria-label="Aumentar"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Box Summary & Checkout Card */}
              <div className="rounded-2xl border border-amber-400/30 bg-amber-950/20 p-6 backdrop-blur-xl lg:col-span-5">
                <h4 className="font-display text-lg font-bold text-white flex items-center justify-between">
                  <span>Resumo da sua Caixa</span>
                  <span className="rounded-full bg-amber-400/20 px-3 py-0.5 text-xs text-amber-300 font-bold">
                    {totalCustomBottles} garrafas
                  </span>
                </h4>

                <div className="mt-4 space-y-2 text-xs text-stone-300 border-b border-white/10 pb-4">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>R$ {customSubtotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  {customDiscount > 0 && (
                    <div className="flex justify-between text-amber-400 font-semibold">
                      <span>Desconto Progressivo ({customDiscount * 100}%)</span>
                      <span>- R$ {(customSubtotal * customDiscount).toFixed(2).replace('.', ',')}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-stone-400">
                    <span>Frete</span>
                    <span>{totalCustomBottles >= 12 ? 'Grátis' : 'Calculado na entrega'}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between">
                  <span className="text-sm font-semibold text-white">Total</span>
                  <span className="font-display text-2xl font-bold text-amber-400">
                    R$ {customFinalPrice.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                {/* Progress helper */}
                {totalCustomBottles < 6 && (
                  <p className="mt-3 text-[11px] text-amber-300/80">
                    💡 Adicione mais {6 - totalCustomBottles} garrafas para ganhar 15% de desconto!
                  </p>
                )}
                {totalCustomBottles >= 6 && totalCustomBottles < 12 && (
                  <p className="mt-3 text-[11px] text-amber-300/80">
                    🎉 Parabéns pelo desconto de 15%! Adicione mais {12 - totalCustomBottles} garrafas para 20% OFF + Frete Grátis!
                  </p>
                )}

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={totalCustomBottles === 0}
                  onClick={handleAddCustomBox}
                  className={`mt-6 w-full flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    totalCustomBottles > 0
                      ? 'bg-amber-400 text-stone-950 hover:bg-amber-300 cursor-pointer shadow-lg shadow-amber-400/20'
                      : 'bg-white/10 text-stone-500 cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>Adicionar Caixa à Sacola</span>
                </motion.button>
              </div>
            </div>
          </div>
        )}

        {/* Guarantees Bar */}
        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-white/10 pt-10">
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-400/10 text-amber-400">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">Envio Refrigerado</h5>
              <p className="text-[11px] text-stone-400">Embalagem térmica que preserva a vida viva.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">Garantia de Frescor</h5>
              <p className="text-[11px] text-stone-400">100% de satisfação ou reposição sem burocracia.</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-400/10 text-rose-400">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h5 className="text-xs font-bold uppercase tracking-wider text-white">Brindes Exclusivos</h5>
              <p className="text-[11px] text-stone-400">Receba mimos e guias de degustação botânica.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
