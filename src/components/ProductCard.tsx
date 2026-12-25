import { Link } from 'react-router-dom'
import type { Product } from '../types'
import { formatBRL } from '../utils'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link to={`/produto/${product.id}`} className="group block text-left">
      <div className="aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100">
        <img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]" />
      </div>
      <h3 className="mt-3 text-sm font-semibold text-neutral-950">{product.name}</h3>
      <p className="mt-1 text-xs text-neutral-500">{product.material}</p>
      <p className="mt-2 text-sm font-bold text-neutral-950">{formatBRL(product.price)}</p>
    </Link>
  )
}
