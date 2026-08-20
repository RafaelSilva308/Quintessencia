import { motion } from 'framer-motion'
import { ShoppingBag } from './Icons'

export default function ShopButton({ accent, onClick, children = 'Adicionar à Sacola' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.96 }}
      className="font-display inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-3.5 text-base font-semibold shadow-[0_18px_40px_-12px_rgba(0,0,0,0.35)] transition-all duration-300 hover:shadow-[0_22px_45px_-10px_rgba(0,0,0,0.45)] cursor-pointer"
      style={{ color: accent }}
    >
      <ShoppingBag className="h-5 w-5" />
      <span>{children}</span>
    </motion.button>
  )
}
