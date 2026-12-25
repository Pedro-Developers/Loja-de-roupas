export type Category = 'Camisetas' | 'Calças' | 'Casacos' | 'Malhas'

export interface Product {
  id: string
  name: string
  category: Category
  price: number
  material: string
  color: string
  sizes: string[]
  stock: number
  image: string
  description: string
}

export interface CartItem {
  product: Product
  size: string
  color: string
  quantity: number
}

export interface User {
  name: string
  email: string
}

export type OrderStatus = 'Pendente' | 'Em transporte' | 'Entregue' | 'Cancelado'

export interface Order {
  id: string
  date: string
  customer: string
  status: OrderStatus
  total: number
  items: CartItem[]
}
