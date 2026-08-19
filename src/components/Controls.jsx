import { motion } from 'framer-motion'

function Arrow({ flip }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      style={{ transform: flip ? 'scaleX(-1)' : undefined }}
    >
      <path
        d="M9 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Controls({ index, total, ink, accent, onPrev, onNext, onSelect }) {
  return (
    <div className="absolute bottom-9 left-1/2 z-30 flex -translate-x-1/2 items-center gap-6 sm:bottom-12">
      <motion.button
        aria-label="Previous slide"
        onClick={onPrev}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition-colors duration-500"
        style={{ color: ink, backgroundColor: `${ink}1a` }}
      >
        <Arrow flip />
      </motion.button>

      <div className="flex items-center gap-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button
            key={i}
            aria-label={`Go to slide ${i + 1}`}
            onClick={() => onSelect(i)}
            className="relative h-2.5 rounded-full transition-all duration-400"
            style={{
              width: i === index ? '26px' : '10px',
              backgroundColor: i === index ? accent : ink,
              opacity: i === index ? 1 : 0.4,
            }}
          />
        ))}
      </div>

      <motion.button
        aria-label="Next slide"
        onClick={onNext}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        className="flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-sm transition-colors duration-500"
        style={{ color: ink, backgroundColor: `${ink}1a` }}
      >
        <Arrow />
      </motion.button>
    </div>
  )
}
