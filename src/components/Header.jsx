import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X, Sparkles, ChevronRight } from './Icons'
import { useCart } from '../context/useCart'

const NAV_LINKS = [
  { label: 'Sabores', href: '#sabores' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Benefícios', href: '#beneficios' },
  { label: 'Processo', href: '#processo' },
  { label: 'Kits & Loja', href: '#kits' },
  { label: 'Depoimentos', href: '#depoimentos' },
  { label: 'Onde Encontrar', href: '#onde-encontrar' },
  { label: 'FAQ', href: '#faq' },
]

export default function Header({ color = '#ffffff' }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { totalItems, setIsOpen } = useCart()

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#0f0e0d]/90 py-3.5 shadow-2xl backdrop-blur-md border-b border-white/10 text-white'
            : 'py-5 text-current'
        }`}
        style={{ color: scrolled ? '#ffffff' : color }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <a
            href="#"
            className="group flex min-w-0 shrink items-center gap-2 transition-transform duration-300 hover:scale-[1.02] sm:gap-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm transition-colors group-hover:bg-white/25 sm:h-9 sm:w-9">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="font-display truncate text-base font-bold tracking-tight sm:text-xl md:text-2xl">
                Quintessência
              </span>
              <span className="hidden truncate text-[10px] tracking-[0.25em] uppercase opacity-75 font-sans -mt-1 min-[420px]:block">
                Kombucha Viva
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-7 text-[14px] font-medium xl:gap-8 lg:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative py-1 opacity-80 transition-all duration-300 hover:opacity-100 hover:text-amber-400 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-current transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3.5 md:gap-4">
            {/* Cart trigger button */}
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => setIsOpen(true)}
              aria-label="Abrir carrinho de compras"
              className={`relative flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 sm:h-10 sm:w-10 ${
                scrolled
                  ? 'bg-white/10 hover:bg-white/20 text-white'
                  : 'bg-black/15 hover:bg-black/25 text-current backdrop-blur-md'
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              {totalItems > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[11px] font-bold text-white shadow-md"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>

            {/* CTA button */}
            <a
              href="#kits"
              className={`hidden sm:inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-300 shadow-md ${
                scrolled
                  ? 'bg-amber-400 text-stone-950 hover:bg-amber-300 hover:shadow-amber-400/20'
                  : 'bg-white text-stone-900 hover:bg-stone-100 hover:shadow-black/10'
              }`}
            >
              <span>Comprar Online</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </a>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Menu principal"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-black/10 p-2 text-current backdrop-blur-sm lg:hidden hover:bg-black/20 sm:h-10 sm:w-10"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col bg-[#0e0d0c]/98 px-6 pt-28 pb-8 text-white backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-5 text-lg font-medium">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-between border-b border-white/10 pb-3 text-white/90 hover:text-amber-400"
                >
                  <span>{link.label}</span>
                  <ChevronRight className="h-4 w-4 text-white/40" />
                </a>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-3 pt-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false)
                  setIsOpen(true)
                }}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 py-3.5 font-medium text-white"
              >
                <ShoppingBag className="h-5 w-5" />
                <span>Ver Sacola ({totalItems} itens)</span>
              </button>

              <a
                href="#kits"
                onClick={() => setMobileMenuOpen(false)}
                className="flex w-full items-center justify-center rounded-xl bg-amber-400 py-3.5 font-semibold text-stone-950 hover:bg-amber-300"
              >
                Explorar Kits & Sabores
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
