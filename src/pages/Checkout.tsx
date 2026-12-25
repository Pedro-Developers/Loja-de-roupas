import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Card, Field } from '../components/UI'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { formatBRL } from '../utils'

export function Checkout() {
  const { items, subtotal, update, clear } = useCart()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [shipping, setShipping] = useState(18)
  const [address, setAddress] = useState('Av. Paulista, 1420, Apto 84 — São Paulo, SP')
  const [payment, setPayment] = useState<'card' | 'pix'>('card')
  const [card, setCard] = useState({ number: '', name: '', expiry: '', cvv: '' })
  const [error, setError] = useState('')

  if (!items.length) return <Card className="mx-auto max-w-xl text-center">
    <h1 className="text-2xl font-bold">Seu carrinho está vazio</h1>
    <p className="mt-3 text-sm text-neutral-600">Explore os lançamentos da coleção atual.</p>
    <Link to="/produtos"><Button className="mt-5">Explorar novidades</Button></Link>
  </Card>

  const submitPayment = (event: FormEvent) => {
    event.preventDefault()
    if (payment === 'card') {
      const number = card.number.replace(/\D/g, '')
      if (number.length !== 16 || !/^\d{2}\/\d{2}$/.test(card.expiry) || card.cvv.length < 3 || card.name.length < 3) {
        setError('Dados incompletos. Use 16 dígitos no cartão, validade MM/AA, CVV e nome impresso.')
        return
      }
      if (number.endsWith('0000')) {
        setError('Cartão recusado. Verifique os dados, confira o limite ou tente Pix.')
        return
      }
    }
    const order = {
      id: `PED-${4822 + Math.floor(Math.random() * 100)}`,
      items,
      subtotal,
      shipping,
      address,
      payment: payment === 'card' ? 'Cartão de crédito' : 'Pix',
      email: user?.email,
    }
    sessionStorage.setItem('atelier-last-order', JSON.stringify(order))
    clear()
    navigate('/pedido-confirmado', { state: order })
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-7 flex gap-5 text-sm">{['Resumo', 'Entrega', 'Pagamento'].map((label, index) => <button key={label} onClick={() => index + 1 < step && setStep(index + 1)} className={step === index + 1 ? 'border-b-2 border-neutral-950 font-bold' : 'text-neutral-500'}>{index + 1}. {label}</button>)}</div>
      {step === 1 && <div className="grid gap-6 md:grid-cols-[1fr_360px]">
        <div className="space-y-3"><h1 className="text-2xl font-bold">Resumo do pedido</h1>{items.map((item, index) => <Card key={`${item.product.id}-${item.size}-${item.color}`} className="flex gap-4"><img src={item.product.image} alt="" className="h-24 w-20 rounded-md object-cover" /><div className="flex-1 text-sm"><p className="font-semibold">{item.product.name}</p><p className="mt-1 text-neutral-500">{item.color} · Tam. {item.size}</p><div className="mt-3 flex items-center gap-3"><button onClick={() => update(index, item.quantity - 1)} className="border border-neutral-300 px-2">−</button><span>{item.quantity}</span><button onClick={() => update(index, item.quantity + 1)} className="border border-neutral-300 px-2">+</button></div></div><p className="font-bold">{formatBRL(item.product.price * item.quantity)}</p></Card>)}</div>
        <Card className="h-fit"><p className="flex justify-between text-sm"><span>Subtotal</span><b>{formatBRL(subtotal)}</b></p><p className="mt-3 flex justify-between text-sm"><span>Frete</span><b>{formatBRL(shipping)}</b></p><p className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-lg"><span>Total</span><b>{formatBRL(subtotal + shipping)}</b></p><Button className="mt-5 w-full" onClick={() => setStep(2)}>Ir para entrega</Button></Card>
      </div>}
      {step === 2 && <div className="mx-auto max-w-xl space-y-5"><h1 className="text-2xl font-bold">Entrega</h1><Field label="Endereço completo" value={address} onChange={event => setAddress(event.target.value)} /><div className="space-y-2">{[[18, 'Entrega padrão (4 a 6 dias úteis)'], [32, 'Entrega expressa (1 a 2 dias úteis)']].map(([value, label]) => <label key={value} className="flex items-center gap-3 rounded-lg border border-neutral-300 p-4 text-sm"><input type="radio" checked={shipping === value} onChange={() => setShipping(Number(value))} /><span>{label}</span><b className="ml-auto">{formatBRL(Number(value))}</b></label>)}</div><Button className="w-full" onClick={() => address ? setStep(3) : setError('Informe o endereço para continuar.')}>Ir para pagamento</Button>{error && <Alert>{error}</Alert>}</div>}
      {step === 3 && <form onSubmit={submitPayment} className="grid gap-6 md:grid-cols-[1fr_360px]">
        <div className="space-y-5"><h1 className="text-2xl font-bold">Pagamento</h1>{error && <Alert>{error}{error.startsWith('Cartão recusado') && <button type="button" onClick={() => { setPayment('pix'); setError('') }} className="mt-2 block font-semibold underline">Tentar com Pix</button>}</Alert>}<div className="grid grid-cols-2 gap-2">{(['card', 'pix'] as const).map(item => <button type="button" key={item} onClick={() => { setPayment(item); setError('') }} className={`rounded-md border p-3 text-sm ${payment === item ? 'border-neutral-950 bg-neutral-50 font-semibold' : 'border-neutral-300'}`}>{item === 'card' ? 'Cartão de crédito' : 'Pix (aprovação imediata)'}</button>)}</div>
          {payment === 'card' ? <div className="grid gap-4"><Field label="Número do cartão" inputMode="numeric" placeholder="0000 0000 0000 0000" value={card.number} onChange={event => setCard({ ...card, number: event.target.value })} /><Field label="Nome impresso" value={card.name} onChange={event => setCard({ ...card, name: event.target.value })} /><div className="grid grid-cols-2 gap-3"><Field label="Validade" placeholder="MM/AA" value={card.expiry} onChange={event => setCard({ ...card, expiry: event.target.value })} /><Field label="CVV" inputMode="numeric" placeholder="123" value={card.cvv} onChange={event => setCard({ ...card, cvv: event.target.value })} /></div><p className="text-xs text-neutral-500">Demonstração: cartão com final 0000 é recusado. Outros números são aprovados.</p></div> : <Alert>O código Pix será gerado ao finalizar. A aprovação é simulada.</Alert>}
        </div>
        <Card className="h-fit"><p className="text-sm">Identificação: <b>{user?.name}</b><br />{user?.email}</p><p className="mt-4 border-t border-neutral-200 pt-4 text-sm">Subtotal <b className="float-right">{formatBRL(subtotal)}</b></p><p className="mt-2 text-sm">Frete <b className="float-right">{formatBRL(shipping)}</b></p><p className="mt-4 flex justify-between border-t border-neutral-200 pt-4 text-lg"><span>Total</span><b>{formatBRL(subtotal + shipping)}</b></p><Button className="mt-5 w-full">Finalizar compra</Button></Card>
      </form>}
    </div>
  )
}
