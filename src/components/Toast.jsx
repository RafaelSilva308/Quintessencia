import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/useCart'
import { CheckCircle2 } from './Icons'

export default function Toast() {
  const { toastMessage, setIsOpen } = useCart()

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          className="fixed bottom-4 right-4 left-4 z-50 mx-auto flex max-w-sm items-center gap-3 rounded-2xl border border-amber-400/40 bg-stone-900/95 px-5 py-3.5 text-white shadow-2xl backdrop-blur-xl sm:left-auto sm:right-6 sm:bottom-6 sm:mx-0"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-400 text-stone-950">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-xs font-bold text-white">Sacola Atualizada!</span>
            <span className="truncate text-[11px] text-stone-300">{toastMessage}</span>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="ml-2 shrink-0 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-amber-300 hover:bg-white/20 transition-colors"
          >
            Ver
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
