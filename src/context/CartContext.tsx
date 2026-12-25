import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { CartItem, Product } from '../types'

interface CartContextValue {
  items: CartItem[]
  count: number
  subtotal: number
  add: (product: Product, size: string, color: string) => void
  update: (index: number, quantity: number) => void
  remove: (index: number) => void
  clear: () => void
}

const CartContext = createContext<CartContextValue | undefined>(undefined)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const value = useMemo<CartContextValue>(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    add: (product, size, color) => setItems(current => {
      const index = current.findIndex(item => item.product.id === product.id && item.size === size && item.color === color)
      if (index < 0) return [...current, { product, size, color, quantity: 1 }]
      return current.map((item, i) => i === index ? { ...item, quantity: item.quantity + 1 } : item)
    }),
    update: (index, quantity) => setItems(current => current.map((item, i) => i === index ? { ...item, quantity } : item).filter(item => item.quantity > 0)),
    remove: index => setItems(current => current.filter((_, i) => i !== index)),
    clear: () => setItems([]),
  }), [items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
