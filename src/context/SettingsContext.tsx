import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

export interface StoreSettings {
  storeName: string
  cnpj: string
  supportEmail: string
  originCep: string
  standardShipping: string
  standardDeadline: string
  expressShipping: string
  expressDeadline: string
  paymentMethod: string
  pixStatus: string
}

const defaults: StoreSettings = {
  storeName: 'ATELIER BASE',
  cnpj: '12.345.678/0001-90',
  supportEmail: 'contato@atelierbase.com.br',
  originCep: '01310-100',
  standardShipping: '18,00',
  standardDeadline: '4 a 6 dias úteis',
  expressShipping: '32,00',
  expressDeadline: '1 a 2 dias úteis',
  paymentMethod: 'Cartão de crédito',
  pixStatus: 'Aprovação imediata',
}

const keys: Record<keyof StoreSettings, string> = {
  storeName: 'atelier-setting-storeName',
  cnpj: 'atelier-setting-cnpj',
  supportEmail: 'atelier-setting-supportEmail',
  originCep: 'atelier-setting-originCep',
  standardShipping: 'atelier-setting-standardShipping',
  standardDeadline: 'atelier-setting-standardDeadline',
  expressShipping: 'atelier-setting-expressShipping',
  expressDeadline: 'atelier-setting-expressDeadline',
  paymentMethod: 'atelier-setting-paymentMethod',
  pixStatus: 'atelier-setting-pixStatus',
}

function loadSettings(): StoreSettings {
  const loaded = {} as StoreSettings
  ;(Object.keys(defaults) as Array<keyof StoreSettings>).forEach(field => {
    loaded[field] = localStorage.getItem(keys[field]) || defaults[field]
  })
  return loaded
}

interface SettingsContextValue {
  settings: StoreSettings
  saveSettings: (settings: StoreSettings) => void
}

const SettingsContext = createContext<SettingsContextValue | undefined>(undefined)

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<StoreSettings>(loadSettings)
  const value = useMemo<SettingsContextValue>(() => ({
    settings,
    saveSettings: next => {
      Object.entries(keys).forEach(([field, key]) => {
        localStorage.setItem(key, next[field as keyof StoreSettings])
      })
      setSettings(next)
    },
  }), [settings])

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (!context) throw new Error('useSettings must be used within SettingsProvider')
  return context
}
