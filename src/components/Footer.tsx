import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 px-4 py-8 text-sm text-neutral-600">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        <div><p className="font-black text-neutral-950">ATELIER BASE</p><p className="mt-2 max-w-xs">Vestuário essencial com foco em corte, matéria-prima e durabilidade.</p></div>
        <div><p className="font-semibold text-neutral-950">Navegação rápida</p><div className="mt-2 flex flex-col gap-1"><Link to="/">Loja</Link><Link to="/admin">Admin</Link><Link to="/produtos?q=Jaqueta+Couro">Simular erros</Link></div></div>
        <div><p className="font-semibold text-neutral-950">Atendimento</p><p className="mt-2">Trocas em até 30 dias<br />contato@atelierbase.com.br</p></div>
      </div>
    </footer>
  )
}
