import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { slides } from '../data/slides'
import Header from './Header'
import ShopButton from './ShopButton'
import Controls from './Controls'

const AUTOPLAY_MS = 6500
const TRANSITION_MS = 800

const FEATHER_MASK =
  'radial-gradient(ellipse 60% 56% at 50% 46%, black 48%, black 60%, transparent 90%)'

export default function Carousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const containerRef = useRef(null)
  const timerRef = useRef(null)
  const hoveringRef = useRef(false)
  const lockedRef = useRef(false)

  const current = slides[index]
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

  const photoX = useTransform(mx, (v) => v * 18)
  const photoY = useTransform(my, (v) => v * 13)
  const photoRotate = useTransform(mx, (v) => v * -3.5)

  const goTo = useCallback((next) => {
    withLock(() => {
      setDirection(next > index || (index === slides.length - 1 && next === 0) ? 1 : -1)
      setIndex(((next % slides.length) + slides.length) % slides.length)
    })
  }, [index, withLock])

  const goNext = useCallback(() => {
    withLock(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % slides.length)
    })
  }, [withLock])

  const goPrev = useCallback(() => {
    withLock(() => {
      setDirection(-1)
      setIndex((i) => (i - 1 + slides.length) % slides.length)
    })
  }, [withLock])

  useEffect(() => {
    timerRef.current = setInterval(() => {
      if (!hoveringRef.current) goNext()
    }, AUTOPLAY_MS)
    return () => clearInterval(timerRef.current)
  }, [goNext])

  const handlePointerMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect()
    rawMx.set((e.clientX - rect.left) / rect.width - 0.5)
    rawMy.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    rawMx.set(0)
    rawMy.set(0)
  }

  return (
    <section
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerEnter={() => (hoveringRef.current = true)}
      onMouseLeave={() => (hoveringRef.current = false)}
      style={{ backgroundColor: current.ambient }}
      className="relative flex min-h-screen w-full flex-col overflow-hidden transition-colors duration-700 ease-in-out"
    >
      <Header color={current.ink} />

      {/* giant flavor watermark, behind the product */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.h1
            key={current.id}
            initial={{ opacity: 0, x: direction * 90 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -direction * 90 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="font-display select-none text-center font-semibold uppercase"
            style={{
              color: current.ink,
              opacity: 0.14,
              fontSize: 'clamp(5rem, 19vw, 15.5rem)',
              lineHeight: 0.9,
            }}
          >
            {watermark}
          </motion.h1>
        </AnimatePresence>
      </div>

      {/* product photo, centered, borderless via feather mask */}
      <div className="relative z-10 flex flex-1 items-center justify-center pt-20">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.id}
            src={current.image}
            alt={`${current.name} — ${current.description}`}
            draggable={false}
            style={{
              x: photoX,
              y: photoY,
              rotate: photoRotate,
              maskImage: FEATHER_MASK,
              WebkitMaskImage: FEATHER_MASK,
            }}
            initial={{ opacity: 0, scale: 0.9, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -16 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="no-select h-[52vh] w-auto object-contain sm:h-[60vh] lg:h-[70vh]"
          />
        </AnimatePresence>
      </div>

      {/* copy + CTA */}
      <div className="relative z-20 flex flex-col items-center gap-2 px-6 pb-28 text-center sm:pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ color: current.ink }}
          >
            <span
              className="font-display text-xs font-semibold tracking-[0.28em] uppercase"
              style={{ color: current.accent }}
            >
              Kombucha
            </span>
            <h2 className="font-display mt-1 text-3xl font-semibold sm:text-4xl">{current.name}</h2>
            <p className="mt-1 text-sm opacity-70 sm:text-base">
              {current.description} &middot; {current.volume}
            </p>
            <div className="mt-6 flex justify-center">
              <ShopButton accent={current.accent} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <Controls
        index={index}
        total={slides.length}
        ink={current.ink}
        accent={current.accent}
        onPrev={goPrev}
        onNext={goNext}
        onSelect={goTo}
      />
    </section>
  )
}
