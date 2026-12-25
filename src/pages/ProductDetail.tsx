import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Alert, Button, Card, Field } from '../components/UI'
import { useCart } from '../context/CartContext'
import { useStore } from '../context/StoreContext'
import { formatBRL } from '../utils'

export function ProductDetail() {
  const { id } = useParams()
  const { products } = useStore()
  const { add } = useCart()
  const product = products.find(item => item.id === id)
  const [size, setSize] = useState('')
  const [color, setColor] = useState(product?.color || '')
  const [added, setAdded] = useState(false)
  const [error, setError] = useState('')
  const [cep, setCep] = useState('')
  const [shipping, setShipping] = useState<boolean | null>(null)

  if (!product) return <Card className="text-center"><h1 className="text-2xl font-bold">Peça não encontrada</h1><Link to="/produtos" className="mt-4 inline-block underline">Voltar ao catálogo</Link></Card>

  const buy = () => {
    if (!size) return setError('Escolha um tamanho para continuar.')
    add(product, size, color)
    setError('')
    setAdded(true)
  }

  return (
    <div className="space-y-8">
      <p className="text-xs text-neutral-500">Início / {product.category} / {product.name}</p>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-[3/4] overflow-hidden rounded-lg bg-neutral-100"><img src={product.image} alt={product.name} className="h-full w-full object-cover" /></div>
        <div className="space-y-5">
          <p className="text-xs text-neutral-500">SKU: {product.id}</p>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-2xl font-bold">{formatBRL(product.price)}<span className="mt-1 block text-sm font-normal text-neutral-500">ou 3x de {formatBRL(product.price / 3)} sem juros</span></p>
          <div><p className="mb-2 text-sm font-semibold">Cor: {color}</p><div className="flex gap-2">{[product.color, 'Preto'].map(item => <button key={item} onClick={() => setColor(item)} className={`rounded-md border px-3 py-2 text-sm ${color === item ? 'border-neutral-950 bg-neutral-50' : 'border-neutral-300'}`}>{item}</button>)}</div></div>
          <div><p className="mb-2 text-sm font-semibold">Tamanho</p><div className="flex flex-wrap gap-2">{product.sizes.map(item => <button key={item} onClick={() => { setSize(item); setError(''); setAdded(false) }} className={`min-w-12 rounded-md border px-3 py-2 text-sm ${size === item ? 'border-neutral-950 bg-neutral-950 text-white' : 'border-neutral-300'}`}>{item}</button>)}</div></div>
          {error && <Alert>{error}</Alert>}
          <Button className="w-full" onClick={buy}>Comprar</Button>
          {added && <Card className="bg-neutral-50"><p className="text-sm">✓ Peça adicionada ao carrinho (Tam. {size})</p><div className="mt-3 flex gap-2"><Link to="/checkout" className="flex-1"><Button className="w-full">Ir para o checkout</Button></Link><Link to="/checkout"><Button variant="secondary" className="w-full">Ver sacola</Button></Link></div></Card>}
          <div className="flex gap-2"><Field label="Calcular frete" placeholder="CEP" value={cep} onChange={event => setCep(event.target.value)} className="flex-1" /><Button variant="secondary" className="mt-[26px]" onClick={() => setShipping(cep.replace(/\D/g, '').length === 8)}>Calcular</Button></div>
          {shipping === false && <Alert>CEP incompleto. Digite os 8 números.</Alert>}
          {shipping && <Card className="text-sm">Entrega padrão (4 a 6 dias úteis): R$ 18,00<br />Entrega expressa (1 a 2 dias úteis): R$ 32,00</Card>}
        </div>
      </div>
      <section className="grid gap-6 border-t border-neutral-200 pt-8 md:grid-cols-2"><div><h2 className="text-xl font-bold">Descrição técnica</h2><p className="mt-3 text-sm leading-6 text-neutral-600">{product.description} Produzido no Brasil com acabamento reforçado e cuidado em cada costura.</p></div><div><h2 className="text-xl font-bold">Composição</h2><p className="mt-3 text-sm leading-6 text-neutral-600">{product.material}. Modelagem reta e durabilidade para uso frequente.</p></div></section>
    </div>
  )
}
