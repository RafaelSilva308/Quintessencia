import { useState, useEffect } from 'react'
import { CartContext } from './cart-context'

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('quintessencia_cart')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [isOpen, setIsOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)
  const [appliedCoupon, setAppliedCoupon] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem('quintessencia_cart', JSON.stringify(cart))
    } catch {
      // ignore
    }
  }, [cart])

  const showToast = (message) => {
    setToastMessage(message)
    setTimeout(() => {
      setToastMessage(null)
    }, 3200)
  }

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + (item.quantity || 1) } : i
        )
      }
      return [...prev, { ...item, quantity: item.quantity || 1 }]
    })
    showToast(`Adicionado: ${item.title || item.name} (${item.quantity || 1}x)`)
  }

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }

  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.id === id) {
            const newQty = i.quantity + delta
            return newQty > 0 ? { ...i, quantity: newQty } : null
          }
          return i
        })
        .filter(Boolean)
    )
  }

  const clearCart = () => {
    setCart([])
    setAppliedCoupon(null)
  }

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0)

  const discountAmount = appliedCoupon ? subtotal * 0.1 : 0
  const freeShippingThreshold = 150
  const freeShipping = subtotal >= freeShippingThreshold || cart.some((i) => i.id === 'caixa-vitalidade')
  const shippingCost = cart.length === 0 ? 0 : freeShipping ? 0 : 18.9
  const total = Math.max(0, subtotal - discountAmount + shippingCost)

  const applyCoupon = (code) => {
    if (code.trim().toUpperCase() === 'PRIMEIRACOMPRA' || code.trim().toUpperCase() === 'PRIMEIRACOMPRA10') {
      setAppliedCoupon({ code: code.toUpperCase(), discount: 0.1 })
      showToast('Cupom de 10% aplicado com sucesso!')
      return { success: true, message: 'Cupom aplicado!' }
    }
    return { success: false, message: 'Cupom inválido ou expirado.' }
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        isOpen,
        setIsOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        subtotal,
        discountAmount,
        appliedCoupon,
        applyCoupon,
        freeShipping,
        freeShippingThreshold,
        shippingCost,
        total,
        toastMessage,
        setToastMessage,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
