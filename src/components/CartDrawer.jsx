import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useCart } from '../context/useCart'
import { X, Trash2, Plus, Minus, ShoppingBag, Truck, Check, ArrowRight, ShieldCheck } from './Icons'

export default function CartDrawer() {
  const {
    cart,
    isOpen,
    setIsOpen,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    freeShipping,
    freeShippingThreshold,
    shippingCost,
    total,
  } = useCart()

  const [couponCode, setCouponCode] = useState('')
  const [couponError, setCouponError] = useState('')
  const [checkoutStep, setCheckoutStep] = useState(null) // 'success' | null

  const progressPercent = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100))
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal)

  const handleApplyCoupon = (e) => {
    e.preventDefault()
    setCouponError('')
    if (!couponCode) return
    const res = applyCoupon(couponCode)
    if (!res.success) {
      setCouponError(res.message)
    }
  }

  const handleSimulateCheckout = () => {
    setCheckoutStep('success')
  }

  const handleClose = () => {
    setIsOpen(false)
    if (checkoutStep === 'success') {
      clearCart()
      setCheckoutStep(null)
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer container */}
          <div className="fixed inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="w-screen max-w-md bg-[#131211] text-white shadow-2xl flex flex-col border-l border-white/10"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 p-6">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="h-5 w-5 text-amber-400" />
                  <h3 className="font-display text-lg font-bold text-white">
                    Sua Sacola Viva
                  </h3>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-stone-300">
                    {cart.reduce((a, b) => a + b.quantity, 0)}
                  </span>
                </div>

                <button
                  onClick={handleClose}
                  className="rounded-full p-2 text-stone-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                  aria-label="Fechar sacola"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {checkoutStep === 'success' ? (
                /* Checkout Success Simulation */
                <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/20 text-emerald-400 mb-4">
                    <Check className="h-8 w-8" />
                  </div>
                  <h4 className="font-display text-2xl font-bold text-white">
                    Pedido Confirmado!
                  </h4>
                  <p className="mt-2 text-xs sm:text-sm text-stone-300">
                    Obrigado por escolher a Quintessência. Suas garrafas já estão sendo preparadas em embalagem térmica refrigerada.
                  </p>

                  <div className="mt-6 w-full rounded-2xl bg-white/5 p-4 text-left border border-white/10 text-xs space-y-2">
                    <div className="flex justify-between">
                      <span className="text-stone-400">Total Pago:</span>
                      <span className="font-bold text-amber-400">R$ {total.toFixed(2).replace('.', ',')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-stone-400">Previsão de Envio:</span>
                      <span className="text-white">Envio em 24h</span>
                    </div>
                  </div>

                  <button
                    onClick={handleClose}
                    className="mt-8 w-full rounded-xl bg-amber-400 py-3.5 text-xs font-bold uppercase tracking-wider text-stone-950 hover:bg-amber-300 transition-colors"
                  >
                    Continuar Navegando
                  </button>
                </div>
              ) : (
                <>
                  {/* Free Shipping Progress Bar */}
                  <div className="border-b border-white/10 bg-black/40 px-6 py-3.5">
                    <div className="flex items-center justify-between text-xs mb-1.5">
                      <span className="flex items-center gap-1.5 text-stone-300 font-medium">
                        <Truck className="h-3.5 w-3.5 text-amber-400" />
                        {freeShipping ? (
                          <strong className="text-emerald-400">Você ganhou Frete Grátis! 🎉</strong>
                        ) : (
                          <span>
                            Faltam <strong className="text-amber-400">R$ {remainingForFreeShipping.toFixed(2).replace('.', ',')}</strong> para frete grátis
                          </span>
                        )}
                      </span>
                      <span className="font-bold text-stone-400">{progressPercent}%</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-amber-400"
                        initial={{ width: 0 }}
                        animate={{ width: `${progressPercent}%` }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Cart Items List */}
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-full text-center py-12">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5 text-stone-500 mb-4">
                          <ShoppingBag className="h-7 w-7" />
                        </div>
                        <h4 className="font-display text-lg font-bold text-white">
                          Sua sacola está vazia
                        </h4>
                        <p className="mt-1 text-xs text-stone-400 max-w-xs">
                          Adicione nossos sabores ou monte um kit especial para experimentar a verdadeira kombucha viva.
                        </p>
                        <a
                          href="#kits"
                          onClick={() => setIsOpen(false)}
                          className="mt-6 rounded-full bg-amber-400 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-950 hover:bg-amber-300 transition-colors"
                        >
                          Ver Kits Disponíveis
                        </a>
                      </div>
                    ) : (
                      cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.05]"
                        >
                          {item.image && (
                            <img
                              src={item.image}
                              alt={item.name || item.title}
                              className="h-16 w-16 shrink-0 object-contain rounded-xl bg-black/30 p-1"
                            />
                          )}
                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h4 className="font-display text-sm font-bold text-white break-words">
                                  {item.title || item.name}
                                </h4>
                                {item.volume && (
                                  <span className="text-[11px] text-stone-400">
                                    {item.volume}
                                  </span>
                                )}
                                {item.customBreakdown && (
                                  <p className="text-[10px] text-amber-300/80 mt-0.5">
                                    {item.customBreakdown}
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-stone-500 hover:text-rose-400 transition-colors p-1"
                                aria-label="Remover item"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-black/40 px-2 py-1">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="text-stone-400 hover:text-white"
                                  aria-label="Diminuir"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="w-5 text-center text-xs font-bold text-white">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="text-stone-400 hover:text-white"
                                  aria-label="Aumentar"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>

                              <span className="font-display text-sm font-bold text-amber-400">
                                R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Cart Footer */}
                  {cart.length > 0 && (
                    <div className="border-t border-white/10 bg-black/60 p-6 space-y-4">
                      {/* Coupon input */}
                      <form onSubmit={handleApplyCoupon} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Cupom (ex: PRIMEIRACOMPRA10)"
                          value={couponCode}
                          onChange={(e) => setCouponCode(e.target.value)}
                          className="flex-1 rounded-xl border border-white/15 bg-stone-900 px-3 py-2 text-xs text-white placeholder-stone-500 uppercase outline-none focus:border-amber-400"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                        >
                          Aplicar
                        </button>
                      </form>

                      {couponError && (
                        <p className="text-[11px] text-rose-400 -mt-2">{couponError}</p>
                      )}
                      {appliedCoupon && (
                        <p className="text-[11px] text-emerald-400 -mt-2 flex items-center gap-1">
                          <Check className="h-3 w-3" />
                          Cupom {appliedCoupon.code} aplicado (-10%)
                        </p>
                      )}

                      {/* Totals */}
                      <div className="space-y-1.5 text-xs text-stone-300 border-t border-white/10 pt-3">
                        <div className="flex justify-between">
                          <span>Subtotal</span>
                          <span>R$ {subtotal.toFixed(2).replace('.', ',')}</span>
                        </div>
                        {discountAmount > 0 && (
                          <div className="flex justify-between text-emerald-400 font-medium">
                            <span>Desconto</span>
                            <span>- R$ {discountAmount.toFixed(2).replace('.', ',')}</span>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <span>Frete</span>
                          <span>
                            {freeShipping ? (
                              <span className="text-emerald-400 font-bold">Grátis</span>
                            ) : (
                              `R$ ${shippingCost.toFixed(2).replace('.', ',')}`
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between border-t border-white/10 pt-2 text-base font-bold text-white">
                          <span>Total</span>
                          <span className="font-display text-xl text-amber-400">
                            R$ {total.toFixed(2).replace('.', ',')}
                          </span>
                        </div>
                      </div>

                      {/* Checkout Action */}
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleSimulateCheckout}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-400 py-3.5 text-xs font-bold uppercase tracking-wider text-stone-950 transition-all hover:bg-amber-300 shadow-xl shadow-amber-400/20 cursor-pointer"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        <span>Finalizar Compra Segura</span>
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    </div>
                  )}
                </>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  )
}
