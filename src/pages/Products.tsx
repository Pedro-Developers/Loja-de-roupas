import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { Alert, Button, Card } from '../components/UI'
import { useStore } from '../context/StoreContext'

export function Products() {
  const [params, setParams] = useSearchParams()
  const { products } = useStore()
  const [filtersOpen, setFiltersOpen] = useState(true)
  const query = params.get('q') || ''
  const category = params.get('categoria') || ''
  const size = params.get('tamanho') || ''
  const color = params.get('cor') || ''
  const range = params.get('preco') || ''
  const page = Number(params.get('pagina') || '1')

  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    value ? next.set(key, value) : next.delete(key)
    next.delete('pagina')
    setParams(next)
  }

  const filtered = useMemo(() => products.filter(product => {
    const haystack = `${product.name} ${product.material} ${product.category}`.toLowerCase()
    return haystack.includes(query.toLowerCase())
      && (!category || product.category === category)
      && (!size || product.sizes.includes(size))
      && (!color || product.color === color)
      && (!range || (range === 'baixo' ? product.price <= 200 : range === 'medio' ? product.price > 200 && product.price <= 450 : product.price > 450))
  }), [products, query, category, size, color, range])

  const pageSize = 4
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize)
  const clear = () => setParams({})

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div><h1 className="text-3xl font-bold">Catálogo de peças</h1><p className="mt-2 text-sm text-neutral-500">{filtered.length} resultados{query && ` para "${query}"`}</p></div>
        <Button variant="secondary" onClick={() => setFiltersOpen(!filtersOpen)}>Filtros</Button>
      </div>
      {filtersOpen && <Card className="grid gap-3 bg-neutral-50 md:grid-cols-5">
        <select value={category} onChange={event => setFilter('categoria', event.target.value)} className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"><option value="">Categoria</option>{['Camisetas', 'Calças', 'Casacos', 'Malhas'].map(item => <option key={item}>{item}</option>)}</select>
        <select value={size} onChange={event => setFilter('tamanho', event.target.value)} className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"><option value="">Tamanho</option>{['PP', 'P', 'M', 'G', 'GG', '38', '40', '42', '44'].map(item => <option key={item}>{item}</option>)}</select>
        <select value={color} onChange={event => setFilter('cor', event.target.value)} className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"><option value="">Cor</option>{['Off-White', 'Cinza Carvão', 'Marinho', 'Mescla'].map(item => <option key={item}>{item}</option>)}</select>
        <select value={range} onChange={event => setFilter('preco', event.target.value)} className="rounded-md border border-neutral-300 bg-white px-3 py-2 text-sm"><option value="">Faixa de preço</option><option value="baixo">Até R$ 200</option><option value="medio">R$ 200 a R$ 450</option><option value="alto">Acima de R$ 450</option></select>
        <button onClick={clear} className="text-left text-sm underline">Limpar tudo</button>
      </Card>}
      {visible.length ? <>
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">{visible.map(product => <ProductCard key={product.id} product={product} />)}</div>
        <div className="flex justify-center gap-2">{Array.from({ length: pages }, (_, index) => <button key={index} onClick={() => setFilter('pagina', String(index + 1))} className={`rounded-md border px-3 py-2 text-sm ${page === index + 1 ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{index + 1}</button>)}</div>
      </> : <Card className="mx-auto max-w-xl text-center">
        <Alert><b>Nenhum resultado encontrado.</b><br />Verifique a ortografia, limpe os filtros ou explore outra categoria.</Alert>
        <Button className="mt-5" onClick={clear}>Ver todas as peças</Button>
      </Card>}
    </div>
  )
}
