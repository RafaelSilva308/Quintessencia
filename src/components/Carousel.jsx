import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { PRODUCTS } from '../data/content'
import Header from './Header'
import ShopButton from './ShopButton'
import Controls from './Controls'
import { useCart } from '../context/useCart'
import { ArrowDown, Sparkles, Star } from './Icons'

const AUTOPLAY_MS = 7000
const TRANSITION_MS = 900
const WIPE_EASE = [0.76, 0, 0.24, 1]

export default function Carousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [baseAmbient, setBaseAmbient] = useState(PRODUCTS[0].ambient)
  const containerRef = useRef(null)
  const timerRef = useRef(null)
  const hoveringRef = useRef(false)
  const lockedRef = useRef(false)
  const { addToCart } = useCart()

  const current = PRODUCTS[index]
  const watermark = current.name.split(' ')[0]

  const withLock = useCallback((fn) => {
    if (lockedRef.current) return
    lockedRef.current = true
    fn()
    setTimeout(() => {
      lockedRef.current = false
    }, TRANSITION_MS)
  }, [])

  const rawMx = useMotionValue(0)
  const rawMy = useMotionValue(0)
  const mx = useSpring(rawMx, { stiffness: 70, damping: 20, mass: 0.6 })
  const my = useSpring(rawMy, { stiffness: 70, damping: 20, mass: 0.6 })

  const photoX = useTransform(mx, (v) => v * 22)
  const photoY = useTransform(my, (v) => v * 15)
  const photoRotate = useTransform(mx, (v) => v * -4)

  const goTo = useCallback(
    (next) => {
      withLock(() => {
        setDirection(next > index || (index === PRODUCTS.length - 1 && next === 0) ? 1 : -1)
        setIndex(((next % PRODUCTS.length) + PRODUCTS.length) % PRODUCTS.length)
      })
    },
    [index, withLock]
  )

  const goNext = useCallback(() => {
    withLock(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % PRODUCTS.length)
    })
  }, [withLock])

  const goPrev = useCallback(() => {
    withLock(() => {
      setDirection(-1)
      setIndex((i) => (i - 1 + PRODUCTS.length) % PRODUCTS.length)
    })
  }, [withLock])

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!hoveringRef.current) goNext()
    }, AUTOPLAY_MS)
    return () => clearInterval(timerRef.current)
  }, [goNext])

  const handlePointerMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    rawMx.set((e.clientX - rect.left) / rect.width - 0.5)
    rawMy.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    rawMx.set(0)
    rawMy.set(0)
  }

  const handleAddToCart = () => {
    addToCart({
      id: current.id,
      name: current.name,
      title: current.name,
      volume: current.volume,
      price: current.price,
      image: current.image,
      quantity: 1,
    })
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={() => (hoveringRef.current = true)}
      onMouseLeave={() => (hoveringRef.current = false)}
      style={{ backgroundColor: baseAmbient }}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-20"
    >
      {/* ambient background wipe */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={current.id}
            className="absolute inset-0"
            style={{ backgroundColor: current.ambient }}
            initial={{ clipPath: direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }}
            animate={{
              clipPath: 'inset(0 0% 0 0%)',
              transition: { duration: TRANSITION_MS / 1000, ease: WIPE_EASE },
            }}
            exit={{ opacity: 0, transition: { duration: 0.05 } }}
            onAnimationComplete={() => setBaseAmbient(current.ambient)}
          />
        </AnimatePresence>
      </div>

      <Header color={current.ink} />

      {/* giant flavor watermark */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <AnimatePresence>
          <motion.div
            key={current.id}
            className="absolute inset-0 flex items-center justify-center overflow-hidden"
            initial={{ clipPath: direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)' }}
            animate={{ clipPath: 'inset(0 0% 0 0%)' }}
            exit={{ clipPath: direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)' }}
            transition={{ duration: TRANSITION_MS / 1000, ease: WIPE_EASE, delay: 0.06 }}
          >
            <h1
              className="font-display select-none whitespace-nowrap text-center text-[3.5rem] font-bold uppercase sm:text-[5.5rem] md:text-[8rem] lg:text-[11rem] xl:text-[14rem] 2xl:text-[17rem]"
              style={{
                color: current.ink,
                opacity: 0.12,
                lineHeight: 0.85,
                letterSpacing: '-0.03em',
              }}
            >
              {watermark}
            </h1>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* product bottle showcase with 3D spring parallax */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            className="relative flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.85, x: direction * 80 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.85, x: -direction * 80 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Glow halo behind bottle */}
            <div
              className="absolute -inset-10 rounded-full blur-3xl opacity-30 pointer-events-none"
              style={{ backgroundColor: current.accent }}
            />

            <motion.img
              src={current.image}
              alt={`${current.name} — ${current.description}`}
              draggable={false}
              style={{
                x: photoX,
                y: photoY,
                rotate: photoRotate,
              }}
              className="no-select relative z-10 h-[48vh] w-auto object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.3)] sm:h-[54vh] lg:h-[62vh]"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Copy, Details & CTA */}
      <div className="relative z-20 flex flex-col items-center gap-3 px-6 pb-20 text-center sm:pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            style={{ color: current.ink }}
            className="max-w-xl"
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-md mb-2 shadow-sm"
              style={{ backgroundColor: `${current.ink}15`, color: current.accent }}
            >
              <Sparkles className="h-3 w-3" />
              <span>{current.badge} &middot; Kombucha Viva</span>
            </div>

            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {current.name}
            </h2>

            <p className="mt-2 text-sm sm:text-base font-medium opacity-80 line-clamp-2">
              {current.description} &middot; <span className="font-bold">{current.volume}</span> &middot; <span className="font-bold">R$ {current.price.toFixed(2).replace('.', ',')}</span>
            </p>

            {/* Rating pills */}
            <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-semibold opacity-75">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span>{current.rating} ({current.reviewsCount} avaliações)</span>
            </div>

            {/* Actions CTA */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <ShopButton accent={current.accent} onClick={handleAddToCart}>
                Adicionar à Sacola &bull; R$ {current.price.toFixed(2).replace('.', ',')}
              </ShopButton>

              <a
                href="#sabores"
                className="inline-flex items-center gap-1.5 rounded-full px-6 py-3.5 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:scale-105"
                style={{
                  backgroundColor: `${current.ink}18`,
                  color: current.ink,
                }}
              >
                Ver Detalhes
              </a>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slider Controls */}
      <Controls
        index={index}
        total={PRODUCTS.length}
        ink={current.ink}
        accent={current.accent}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
      />

      {/* Scroll down indicator */}
      <motion.a
        href="#sobre"
        aria-label="Rolar para a seção sobre"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        className="hidden md:flex absolute right-10 bottom-8 z-30 items-center gap-2 text-xs font-semibold uppercase tracking-widest opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
        style={{ color: current.ink }}
      >
        <span>Descobrir</span>
        <ArrowDown className="h-3.5 w-3.5" />
      </motion.a>
    </section>
  )
}
