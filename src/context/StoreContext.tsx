import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { initialProducts } from '../data/mockData'
import type { Product } from '../types'

interface StoreContextValue {
  products: Product[]
  addProduct: (product: Product) => void
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState(initialProducts)
  const value = useMemo(() => ({
    products,
    addProduct: (product: Product) => setProducts(current => [product, ...current]),
  }), [products])
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used within StoreProvider')
  return context
}
