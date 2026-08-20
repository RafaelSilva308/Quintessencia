import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PRODUCTS } from '../data/content'
import { useCart } from '../context/useCart'
import { Sparkles, Utensils, CheckCircle2, ShoppingBag, Plus, Minus, Star } from './Icons'

export default function FlavorExplorer() {
  const [selectedId, setSelectedId] = useState(PRODUCTS[0].id)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

  const currentProduct = PRODUCTS.find((p) => p.id === selectedId) || PRODUCTS[0]

  const handleAdd = () => {
    addToCart({
      id: currentProduct.id,
      name: currentProduct.name,
      title: currentProduct.name,
      volume: currentProduct.volume,
      price: currentProduct.price,
      image: currentProduct.image,
      quantity: quantity,
    })
    setQuantity(1)
  }

  return (
    <section id="sabores" className="relative overflow-hidden bg-[#121110] py-28 text-white lg:py-36">
      {/* Background ambient lighting */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700 opacity-25 blur-[150px]"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${currentProduct.accent} 0%, transparent 60%)`,
        }}
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-3 w-3" />
            <span>Perfil Sensorial & Sabores</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Descubra as Criações Vivas
          </h2>

          <p className="mt-3 text-stone-400 text-sm sm:text-base">
            Cada sabor é uma receita autoral desenvolvida para harmonizar saúde celular, aroma botânico e prazer gastronômico inigualável.
          </p>
        </div>

        {/* Flavor Selector Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {PRODUCTS.map((prod) => {
            const isSelected = prod.id === selectedId
            return (
              <button
                key={prod.id}
                onClick={() => {
                  setSelectedId(prod.id)
                  setQuantity(1)
                }}
                className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'text-stone-950 shadow-lg'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
                style={{
                  backgroundColor: isSelected ? prod.accent : undefined,
                  color: isSelected ? '#ffffff' : undefined,
                }}
              >
                {prod.name}
                {prod.badge && (
                  <span className="ml-2 rounded-full bg-black/20 px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider">
                    {prod.badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Interactive Deep Dive Card */}
        <div className="mt-12 overflow-hidden rounded-3xl border border-white/10 bg-stone-900/60 p-6 shadow-2xl backdrop-blur-2xl sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentProduct.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
            >
              {/* Product Bottle Showcase with dynamic halo */}
              <div className="flex flex-col items-center justify-center lg:col-span-5">
                <div className="relative flex items-center justify-center">
                  <div
                    className="absolute -inset-10 rounded-full blur-2xl opacity-40 transition-colors duration-500"
                    style={{ backgroundColor: currentProduct.accent }}
                  />

                  <motion.img
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="relative z-10 h-[380px] sm:h-[440px] w-auto object-contain drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Rating & reviews badge */}
                <div className="mt-4 flex items-center gap-2 rounded-full bg-white/5 px-4 py-1.5 border border-white/10 text-xs">
                  <div className="flex items-center text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="font-bold text-white">{currentProduct.rating}</span>
                  <span className="text-stone-400">({currentProduct.reviewsCount} opiniões)</span>
                </div>
              </div>

              {/* Product Details & Sensory Radar */}
              <div className="flex flex-col lg:col-span-7">
                <div className="flex items-center gap-2">
                  <span
                    className="font-display text-xs font-bold uppercase tracking-[0.25em]"
                    style={{ color: currentProduct.accent }}
                  >
                    {currentProduct.subtitle}
                  </span>
                </div>

                <h3 className="font-display mt-1 text-3xl font-bold text-white sm:text-4xl">
                  {currentProduct.name}
                </h3>

                <p className="mt-1 text-sm font-medium text-amber-200/80">
                  {currentProduct.tagline}
                </p>

                <p className="mt-4 text-sm text-stone-300 sm:text-base leading-relaxed">
                  {currentProduct.description}
                </p>

                {/* Sensory Attributes / Radar Bars */}
                <div className="mt-6 rounded-2xl bg-black/30 p-5 border border-white/5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-4 flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                    Balanço Sensorial & Notas
                  </h4>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {Object.entries(currentProduct.tastingNotes).map(([key, val]) => {
                      const labels = {
                        acidity: 'Acidez Nobre',
                        sweetness: 'Doçura Residual',
                        fizz: 'Gaseificação & Efervescência',
                        freshness: 'Refrescância Botânica',
                      }
                      return (
                        <div key={key} className="flex flex-col gap-1.5">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-stone-300">{labels[key]}</span>
                            <span className="font-bold text-white">{val}%</span>
                          </div>
                          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${val}%` }}
                              transition={{ duration: 0.8, ease: 'easeOut' }}
                              className="h-full rounded-full"
                              style={{ backgroundColor: currentProduct.accent }}
                            />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Ingredients & Harmonization */}
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Ingredientes Reais
                    </h5>
                    <ul className="space-y-1 text-xs text-stone-300">
                      {currentProduct.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-400/80">•</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
                    <h5 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5 mb-2">
                      <Utensils className="h-3.5 w-3.5" />
                      Harmonização Sugerida
                    </h5>
                    <ul className="space-y-1 text-xs text-stone-300">
                      {currentProduct.harmonization.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-amber-400/80">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Add to Cart Footer */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div>
                    <span className="text-xs text-stone-400 uppercase tracking-wider">Preço Unitário</span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-3xl font-bold text-white">
                        R$ {currentProduct.price.toFixed(2).replace('.', ',')}
                      </span>
                      <span className="text-xs text-stone-400">/ {currentProduct.volume}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {/* Quantity counter */}
                    <div className="flex items-center rounded-full border border-white/20 bg-black/40 px-3 py-1.5">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="p-1 text-stone-400 hover:text-white transition-colors"
                        aria-label="Diminuir quantidade"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold text-white">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="p-1 text-stone-400 hover:text-white transition-colors"
                        aria-label="Aumentar quantidade"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleAdd}
                      className="inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold text-stone-950 shadow-xl transition-all duration-300 cursor-pointer"
                      style={{ backgroundColor: currentProduct.accent, color: '#ffffff' }}
                    >
                      <ShoppingBag className="h-4 w-4" />
                      <span>Adicionar &bull; R$ {(currentProduct.price * quantity).toFixed(2).replace('.', ',')}</span>
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
