import { Outlet } from 'react-router-dom'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  return (
    <div className="min-h-screen bg-white text-neutral-950">
      <Header />
      <main className="mx-auto min-h-[65vh] max-w-6xl px-4 py-8"><Outlet /></main>
      <Footer />
    </div>
  )
}
