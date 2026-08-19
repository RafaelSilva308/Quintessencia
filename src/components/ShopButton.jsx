import { motion } from 'framer-motion'

export default function ShopButton({ accent, children = 'Comprar agora' }) {
  return (
    <motion.button
      type="button"
      onClick={(e) => e.preventDefault()}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      className="font-display rounded-full bg-white px-9 py-4 text-lg font-semibold shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] transition-colors duration-500"
      style={{ color: accent }}
    >
      {children}
    </motion.button>
  )
}
