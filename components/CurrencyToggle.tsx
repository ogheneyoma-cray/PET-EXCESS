'use client'

import { useCurrency } from '@/context/CurrencyContext'

export default function CurrencyToggle() {
  const { currency, toggleCurrency } = useCurrency()

  return (
    <button
      onClick={toggleCurrency}
      className="flex items-center gap-1 text-2xs font-body font-medium tracking-widest uppercase border border-border rounded-full px-3 py-1.5 hover:border-forest hover:text-forest transition-colors duration-200 min-h-[44px] md:min-h-0"
      aria-label={`Switch to ${currency === 'NGN' ? 'USD' : 'NGN'}`}
    >
      <span className={currency === 'NGN' ? 'text-forest font-semibold' : 'text-muted'}>
        NGN
      </span>
      <span className="text-border mx-0.5">/</span>
      <span className={currency === 'USD' ? 'text-forest font-semibold' : 'text-muted'}>
        USD
      </span>
    </button>
  )
}
