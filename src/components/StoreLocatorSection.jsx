import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { STORE_LOCATIONS } from '../data/content'
import { MapPin, Navigation, Store, Truck, ShoppingBag, ExternalLink } from './Icons'

export default function StoreLocatorSection() {
  const [selectedCity, setSelectedCity] = useState(STORE_LOCATIONS[0].city)

  const currentCityData = STORE_LOCATIONS.find((c) => c.city === selectedCity) || STORE_LOCATIONS[0]

  return (
    <section id="onde-encontrar" className="relative overflow-hidden bg-[#0c0b0a] py-28 text-white lg:py-36">
      {/* Glow */}
      <div className="pointer-events-none absolute top-1/2 right-10 h-96 w-96 rounded-full bg-amber-500/10 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <MapPin className="h-3 w-3" />
            <span>Presença & Pontos de Venda</span>
          </div>

          <h2 className="font-display mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Onde Encontrar a Quintessência
          </h2>

          <p className="mt-4 text-sm text-stone-400 sm:text-base leading-relaxed">
            Presente nos melhores empórios orgânicos, cafés botânicos e bistrôs selecionados do país, além de entrega expressa refrigerada.
          </p>

          {/* City Selector Tabs */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {STORE_LOCATIONS.map((loc) => (
              <button
                key={loc.city}
                onClick={() => setSelectedCity(loc.city)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  selectedCity === loc.city
                    ? 'bg-amber-400 text-stone-950 shadow-lg shadow-amber-400/20'
                    : 'bg-white/5 text-stone-300 hover:bg-white/10 hover:text-white border border-white/10'
                }`}
              >
                {loc.city} ({loc.state})
              </button>
            ))}
          </div>
        </div>

        {/* City Stores & Delivery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Stores List */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentCityData.city}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 gap-4 sm:grid-cols-2"
              >
                {currentCityData.places.map((place, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col justify-between rounded-2xl border border-white/10 bg-stone-900/60 p-6 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/40 hover:bg-stone-900/90"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-300 uppercase tracking-wider">
                          {place.type}
                        </span>
                        <Store className="h-4 w-4 text-stone-400" />
                      </div>

                      <h4 className="font-display mt-3 text-lg font-bold text-white">
                        {place.name}
                      </h4>

                      <p className="mt-2 text-xs text-stone-400 flex items-start gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                        <span>{place.address}</span>
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-[11px] text-emerald-400 font-medium flex items-center gap-1">
                        ● Estoque vivo verificado
                      </span>
                      <a
                        href={`https://maps.google.com/?q=${encodeURIComponent(place.name + ' ' + place.address)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-amber-200 transition-colors"
                      >
                        <span>Rotas</span>
                        <Navigation className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Delivery & B2B Partner Box */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-2xl border border-amber-400/30 bg-amber-950/20 p-6 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-stone-950">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-display text-base font-bold text-white">
                    Delivery Express & Nacional
                  </h4>
                  <p className="text-xs text-stone-300">Embalagem térmica garantida</p>
                </div>
              </div>

              <p className="mt-4 text-xs text-stone-300 leading-relaxed">
                Peça no conforto de casa. Entregas no mesmo dia em capitais e frete rápido refrigerado para todo o Brasil.
              </p>

              <a
                href="#kits"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 py-3 text-xs font-bold uppercase tracking-wider text-stone-950 transition-colors hover:bg-amber-300"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Pedir Online Agora</span>
              </a>
            </div>

            {/* B2B wholesale teaser */}
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-xl">
              <h5 className="text-sm font-bold text-white uppercase tracking-wider">
                Tem um café, empório ou restaurante?
              </h5>
              <p className="mt-2 text-xs text-stone-400">
                Torne-se um parceiro oficial Quintessência e leve kombucha artesanal de altíssimo padrão aos seus clientes.
              </p>
              <a
                href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20revender%20Quintessencia"
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200"
              >
                <span>Fale com nossa equipe comercial</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
