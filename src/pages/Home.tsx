import { Link } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { Button } from '../components/UI'
import { useStore } from '../context/StoreContext'

export function Home() {
  const { products } = useStore()
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-50 md:grid md:grid-cols-2">
        <div className="flex flex-col justify-center p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-neutral-500">Coleção Essencial 2026</p>
          <h1 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">Formas puras em algodão e lã fria.</h1>
          <p className="mt-5 max-w-md text-sm leading-6 text-neutral-600">Peças estruturadas de uso diário com modelagem reta, acabamento limpo e paleta neutra permanente.</p>
          <div className="mt-7"><Link to="/produtos"><Button>Explorar coleção</Button></Link></div>
        </div>
        <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=85" alt="Coleção essencial ATELIER BASE" className="h-full min-h-80 w-full object-cover" />
      </section>
      <section>
        <div className="mb-5 flex items-end justify-between"><h2 className="text-2xl font-bold">Novidades em destaque</h2><Link to="/produtos" className="text-sm underline">Ver todo o catálogo</Link></div>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{products.slice(0, 4).map(product => <ProductCard key={product.id} product={product} />)}</div>
      </section>
    </div>
  )
}
