import type { Category, Order, Product, User } from '../types'

export const categories: Category[] = ['Camisetas', 'Calças', 'Casacos', 'Malhas']

export const initialProducts: Product[] = [
  {
    id: 'AT-CAM-001',
    name: 'Camiseta Heavyweight Off-White',
    category: 'Camisetas',
    price: 189.9,
    material: 'Algodão Pima 240g',
    color: 'Off-White',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    stock: 42,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    description: 'Camiseta de algodão Pima com gramatura alta, modelagem reta e acabamento limpo.',
  },
  {
    id: 'AT-CAL-004',
    name: 'Calça Alfaiataria Pregas Carvão',
    category: 'Calças',
    price: 429,
    material: 'Lã fria e viscose',
    color: 'Cinza Carvão',
    sizes: ['38', '40', '42', '44'],
    stock: 5,
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85',
    description: 'Calça de alfaiataria com pregas frontais, cintura ajustada e caimento estruturado.',
  },
  {
    id: 'AT-CAS-009',
    name: 'Overshirt Sarja Estruturada',
    category: 'Casacos',
    price: 549.9,
    material: 'Sarja 100% algodão',
    color: 'Marinho',
    sizes: ['P', 'M', 'G', 'GG'],
    stock: 18,
    image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=900&q=85',
    description: 'Overshirt em sarja estruturada com bolsos utilitários e corte amplo.',
  },
  {
    id: 'AT-MAL-012',
    name: 'Suéter Tricô Merino Mescla',
    category: 'Malhas',
    price: 389,
    material: 'Lã merino fina',
    color: 'Mescla',
    sizes: ['P', 'M', 'G'],
    stock: 29,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85',
    description: 'Suéter leve em lã merino com textura macia e gola clássica.',
  },
  {
    id: 'AT-CAM-002',
    name: 'Camiseta Manga Longa Base',
    category: 'Camisetas',
    price: 229.9,
    material: 'Algodão orgânico',
    color: 'Off-White',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
    stock: 31,
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85',
    description: 'Camiseta manga longa de algodão orgânico com toque macio.',
  },
  {
    id: 'AT-CAL-005',
    name: 'Calça Chino Reta Grafite',
    category: 'Calças',
    price: 359,
    material: 'Sarja de algodão leve',
    color: 'Cinza Carvão',
    sizes: ['38', '40', '42', '44'],
    stock: 3,
    image: 'https://images.unsplash.com/photo-1624378439575-d2b6cb5d3d8e?auto=format&fit=crop&w=900&q=85',
    description: 'Chino reto em sarja leve, versátil e confortável para o dia a dia.',
  },
]

export const demoUser: User = {
  name: 'Marina Oliveira',
  email: 'marina.oliveira@email.com',
}

export const initialOrders: Order[] = [
  { id: 'PED-4822', date: '25/12/2026', customer: 'Marina Oliveira', status: 'Pendente', total: 636.9, items: [] },
  { id: 'PED-4821', date: '22/12/2026', customer: 'Camila Ferreira', status: 'Em transporte', total: 389, items: [] },
  { id: 'PED-4790', date: '18/12/2026', customer: 'Lucas Mendes', status: 'Entregue', total: 549.9, items: [] },
  { id: 'PED-4755', date: '02/12/2026', customer: 'Bruno Almeida', status: 'Cancelado', total: 189.9, items: [] },
]

export const customers = [
  { name: 'Marina Oliveira', email: 'marina.oliveira@email.com', orders: 4, spent: 1842.7 },
  { name: 'Lucas Mendes', email: 'lucas.mendes@email.com', orders: 2, spent: 978.9 },
  { name: 'Camila Ferreira', email: 'camila.ferreira@email.com', orders: 3, spent: 1249 },
  { name: 'Bruno Almeida', email: 'bruno.almeida@email.com', orders: 1, spent: 189.9 },
]
