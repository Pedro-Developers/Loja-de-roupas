import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { StoreProvider } from './context/StoreContext'
import { SettingsProvider } from './context/SettingsContext'
import { AdminAuthProvider } from './context/AdminAuthContext'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <CartProvider>
        <StoreProvider>
          <AdminAuthProvider>
            <SettingsProvider>
              <App />
            </SettingsProvider>
          </AdminAuthProvider>
        </StoreProvider>
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)
