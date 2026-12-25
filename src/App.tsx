import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Account } from './pages/Account'
import { Admin } from './pages/Admin'
import { Checkout } from './pages/Checkout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { NotFound } from './pages/NotFound'
import { OrderConfirmed } from './pages/OrderConfirmed'
import { ProductDetail } from './pages/ProductDetail'
import { Products } from './pages/Products'

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="produtos" element={<Products />} />
          <Route path="produto/:id" element={<ProductDetail />} />
          <Route path="login" element={<Login />} />
          <Route path="checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>} />
          <Route path="pedido-confirmado" element={<ProtectedRoute><OrderConfirmed /></ProtectedRoute>} />
          <Route path="conta/*" element={<ProtectedRoute><Account /></ProtectedRoute>} />
          <Route path="*" element={<NotFound />} />
        </Route>
        <Route path="admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  )
}
