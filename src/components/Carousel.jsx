import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { slides } from '../data/slides'
import Header from './Header'
import ShopButton from './ShopButton'
import Controls from './Controls'

const AUTOPLAY_MS = 6500
const TRANSITION_MS = 900
const WIPE_EASE = [0.76, 0, 0.24, 1]

export default function Carousel() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  // the base ambient color only updates once the wipe finishes, so the outgoing
  // color stays put underneath while the incoming color sweeps in over it
  const [baseAmbient, setBaseAmbient] = useState(slides[0].ambient)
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
      style={{ backgroundColor: baseAmbient }}
      className="relative flex min-h-screen w-full flex-col overflow-hidden"
    >
      {/* ambient background, wipes in from the leading edge on every slide change;
          the base color above only catches up once the wipe finishes */}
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

      {/* giant flavor watermark, behind the product — wipes in with the background */}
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
              className="font-display select-none whitespace-nowrap text-center text-[2.75rem] font-semibold uppercase sm:text-[4.5rem] md:text-[6rem] lg:text-[9rem] xl:text-[12rem] 2xl:text-[15.5rem]"
              style={{
                color: current.ink,
                opacity: 0.14,
                lineHeight: 0.9,
              }}
            >
              {watermark}
            </h1>
          </motion.div>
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
            }}
            initial={{ opacity: 0, scale: 0.88, x: direction * 70 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.88, x: -direction * 70 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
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
