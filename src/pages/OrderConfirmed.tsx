import { useLocation, Link } from 'react-router-dom'
import { Button, Card } from '../components/UI'
import { formatBRL } from '../utils'

interface ConfirmedOrder {
  id: string
  items: Array<{ product: { name: string; image: string; price: number }; size: string; quantity: number }>
  subtotal: number
  shipping: number
  address: string
  payment: string
  email?: string
}

export function OrderConfirmed() {
  const location = useLocation()
  let order = location.state as ConfirmedOrder | null
  if (!order) {
    try { order = JSON.parse(sessionStorage.getItem('atelier-last-order') || 'null') as ConfirmedOrder | null } catch { order = null }
  }
  if (!order) return <Card className="mx-auto max-w-xl text-center"><h1 className="text-2xl font-bold">Pedido não encontrado</h1><Link to="/"><Button className="mt-5">Voltar para a loja</Button></Link></Card>

  return (
    <Card className="mx-auto max-w-2xl space-y-5">
      <p className="text-sm">✓ Pedido #{order.id}</p><h1 className="text-3xl font-bold">Compra concluída com sucesso</h1><p className="text-sm text-neutral-600">A confirmação foi enviada para {order.email || 'seu e-mail'}.</p>
      <div className="grid gap-4 border-y border-neutral-200 py-5 sm:grid-cols-2"><div><p className="text-xs text-neutral-500">Previsão de entrega</p><p className="mt-1 font-semibold">30/12/2026 a 05/01/2027</p></div><div><p className="text-xs text-neutral-500">Endereço</p><p className="mt-1 font-semibold">{order.address}</p></div></div>
      <div className="space-y-3">{order.items.map(item => <div key={`${item.product.name}-${item.size}`} className="flex justify-between text-sm"><span>{item.product.name}<br /><span className="text-neutral-500">Tam. {item.size} · Qtd: {item.quantity}</span></span><b>{formatBRL(item.product.price * item.quantity)}</b></div>)}</div>
      <p className="flex justify-between border-t border-neutral-200 pt-4 text-lg"><span>Total ({order.payment})</span><b>{formatBRL(order.subtotal + order.shipping)}</b></p>
      <Link to="/conta/pedidos"><Button className="w-full">Acompanhar meu pedido</Button></Link><Link to="/"><Button variant="secondary" className="w-full">Voltar para a loja</Button></Link>
    </Card>
  )
}
