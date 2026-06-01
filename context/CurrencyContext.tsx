'use client'

import { createContext, useContext, useState, useCallback, ReactNode } from 'react'
import { formatNGN, formatUSD } from '@/data/products'

type Currency = 'NGN' | 'USD'

interface CurrencyContextType {
  currency: Currency
  toggleCurrency: () => void
  formatPrice: (priceNGN: number, priceUSD: number) => string
  symbol: string
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined)

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrency] = useState<Currency>('NGN')

  const toggleCurrency = useCallback(() => {
    setCurrency((prev) => (prev === 'NGN' ? 'USD' : 'NGN'))
  }, [])

  const formatPrice = useCallback(
    (priceNGN: number, priceUSD: number): string => {
      return currency === 'NGN' ? formatNGN(priceNGN) : formatUSD(priceUSD)
    },
    [currency]
  )

  const symbol = currency === 'NGN' ? '₦' : '$'

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, formatPrice, symbol }}>
      {children}
    </CurrencyContext.Provider>
  )
}

export function useCurrency(): CurrencyContextType {
  const ctx = useContext(CurrencyContext)
  if (!ctx) throw new Error('useCurrency must be used within CurrencyProvider')
  return ctx
}
