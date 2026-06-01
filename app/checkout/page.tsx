'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useCart } from '@/context/CartContext'
import { useCurrency } from '@/context/CurrencyContext'
import { formatNGN, formatUSD } from '@/data/products'

function generateOrderNumber(): string {
  return 'PE-' + Math.random().toString(36).substring(2, 8).toUpperCase()
}

export default function CheckoutPage() {
  const router = useRouter()
  const { items, cartTotal, cartTotalUSD, clearCart, cartCount } = useCart()
  const { currency, formatPrice } = useCurrency()

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zip: '',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCvc: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const displayTotal =
    currency === 'NGN' ? formatNGN(cartTotal) : formatUSD(cartTotalUSD)

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev }
        delete updated[field]
        return updated
      })
    }
  }

  function formatCardNumber(value: string): string {
    return value
      .replace(/\D/g, '')
      .slice(0, 16)
      .replace(/(.{4})/g, '$1 ')
      .trim()
  }

  function formatExpiry(value: string): string {
    const digits = value.replace(/\D/g, '').slice(0, 4)
    if (digits.length >= 3) return digits.slice(0, 2) + '/' + digits.slice(2)
    return digits
  }

  function validate(): boolean {
    const newErrors: Record<string, string> = {}
    if (!form.firstName.trim()) newErrors.firstName = 'Required'
    if (!form.lastName.trim()) newErrors.lastName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = 'Valid email required'
    if (!form.phone.trim()) newErrors.phone = 'Required'
    if (!form.address.trim()) newErrors.address = 'Required'
    if (!form.city.trim()) newErrors.city = 'Required'
    if (!form.state.trim()) newErrors.state = 'Required'
    if (!form.cardNumber.trim() || form.cardNumber.replace(/\s/g, '').length < 16)
      newErrors.cardNumber = 'Valid 16-digit card number required'
    if (!form.cardName.trim()) newErrors.cardName = 'Required'
    if (!form.cardExpiry.trim() || form.cardExpiry.length < 5)
      newErrors.cardExpiry = 'Valid MM/YY required'
    if (!form.cardCvc.trim() || form.cardCvc.length < 3)
      newErrors.cardCvc = 'Valid CVC required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    const orderNumber = generateOrderNumber()
    await new Promise((r) => setTimeout(r, 1200))
    clearCart()
    router.push(`/order-confirmation?order=${orderNumber}`)
  }

  if (items.length === 0) {
    return (
      <div className="page-container text-center py-24">
        <h1 className="font-display text-3xl font-light mb-4">Your cart is empty</h1>
        <p className="font-body text-sm text-muted mb-8">Add some items before checking out.</p>
        <Link href="/shop" className="btn-primary">
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="mb-10">
        <p className="section-label mb-2">Secure Checkout</p>
        <h1 className="page-heading">Complete your order</h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
          {/* Form */}
          <div className="lg:col-span-3 space-y-10">
            {/* Contact */}
            <section>
              <h2 className="font-display text-xl font-light mb-6 pb-3 border-b border-border">
                Contact Information
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="input-label" htmlFor="firstName">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    autoComplete="given-name"
                    value={form.firstName}
                    onChange={(e) => set('firstName', e.target.value)}
                    className={`input-field ${errors.firstName ? 'border-red-400' : ''}`}
                    placeholder="John"
                  />
                  {errors.firstName && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.firstName}</p>
                  )}
                </div>
                <div>
                  <label className="input-label" htmlFor="lastName">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    autoComplete="family-name"
                    value={form.lastName}
                    onChange={(e) => set('lastName', e.target.value)}
                    className={`input-field ${errors.lastName ? 'border-red-400' : ''}`}
                    placeholder="Doe"
                  />
                  {errors.lastName && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.lastName}</p>
                  )}
                </div>
                <div>
                  <label className="input-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => set('email', e.target.value)}
                    className={`input-field ${errors.email ? 'border-red-400' : ''}`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.email}</p>
                  )}
                </div>
                <div>
                  <label className="input-label" htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => set('phone', e.target.value)}
                    className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
                    placeholder="+234 800 000 0000"
                  />
                  {errors.phone && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>
              </div>
            </section>

            {/* Shipping */}
            <section>
              <h2 className="font-display text-xl font-light mb-6 pb-3 border-b border-border">
                Shipping Address
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="input-label" htmlFor="address">Street Address</label>
                  <input
                    id="address"
                    type="text"
                    autoComplete="street-address"
                    value={form.address}
                    onChange={(e) => set('address', e.target.value)}
                    className={`input-field ${errors.address ? 'border-red-400' : ''}`}
                    placeholder="123 Main Street"
                  />
                  {errors.address && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.address}</p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label" htmlFor="city">City</label>
                    <input
                      id="city"
                      type="text"
                      autoComplete="address-level2"
                      value={form.city}
                      onChange={(e) => set('city', e.target.value)}
                      className={`input-field ${errors.city ? 'border-red-400' : ''}`}
                      placeholder="Lagos"
                    />
                    {errors.city && (
                      <p className="font-body text-xs text-red-500 mt-1">{errors.city}</p>
                    )}
                  </div>
                  <div>
                    <label className="input-label" htmlFor="state">State</label>
                    <input
                      id="state"
                      type="text"
                      autoComplete="address-level1"
                      value={form.state}
                      onChange={(e) => set('state', e.target.value)}
                      className={`input-field ${errors.state ? 'border-red-400' : ''}`}
                      placeholder="Lagos State"
                    />
                    {errors.state && (
                      <p className="font-body text-xs text-red-500 mt-1">{errors.state}</p>
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label" htmlFor="zip">Postcode (optional)</label>
                    <input
                      id="zip"
                      type="text"
                      autoComplete="postal-code"
                      value={form.zip}
                      onChange={(e) => set('zip', e.target.value)}
                      className="input-field"
                      placeholder="100001"
                    />
                  </div>
                  <div>
                    <label className="input-label">Country</label>
                    <div className="input-field bg-parchment text-muted cursor-default select-none">
                      Nigeria
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Payment */}
            <section>
              <h2 className="font-display text-xl font-light mb-6 pb-3 border-b border-border flex items-center gap-3">
                Payment Details
                <div className="flex items-center gap-1.5 ml-auto">
                  <svg className="w-4 h-4 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  <span className="font-body text-xs text-muted">SSL Secured</span>
                </div>
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="input-label" htmlFor="cardNumber">Card Number</label>
                  <div className="relative">
                    <input
                      id="cardNumber"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      value={form.cardNumber}
                      onChange={(e) => set('cardNumber', formatCardNumber(e.target.value))}
                      className={`input-field pr-12 ${errors.cardNumber ? 'border-red-400' : ''}`}
                      placeholder="1234 5678 9012 3456"
                      maxLength={19}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                      <div className="w-6 h-4 bg-red-500 rounded-sm opacity-70" />
                      <div className="w-6 h-4 bg-yellow-400 rounded-sm opacity-70 -ml-2" />
                    </div>
                  </div>
                  {errors.cardNumber && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.cardNumber}</p>
                  )}
                </div>

                <div>
                  <label className="input-label" htmlFor="cardName">Name on Card</label>
                  <input
                    id="cardName"
                    type="text"
                    autoComplete="cc-name"
                    value={form.cardName}
                    onChange={(e) => set('cardName', e.target.value)}
                    className={`input-field ${errors.cardName ? 'border-red-400' : ''}`}
                    placeholder="JOHN DOE"
                  />
                  {errors.cardName && (
                    <p className="font-body text-xs text-red-500 mt-1">{errors.cardName}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="input-label" htmlFor="cardExpiry">Expiry Date</label>
                    <input
                      id="cardExpiry"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-exp"
                      value={form.cardExpiry}
                      onChange={(e) => set('cardExpiry', formatExpiry(e.target.value))}
                      className={`input-field ${errors.cardExpiry ? 'border-red-400' : ''}`}
                      placeholder="MM/YY"
                      maxLength={5}
                    />
                    {errors.cardExpiry && (
                      <p className="font-body text-xs text-red-500 mt-1">{errors.cardExpiry}</p>
                    )}
                  </div>
                  <div>
                    <label className="input-label" htmlFor="cardCvc">CVC / CVV</label>
                    <input
                      id="cardCvc"
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-csc"
                      value={form.cardCvc}
                      onChange={(e) =>
                        set('cardCvc', e.target.value.replace(/\D/g, '').slice(0, 4))
                      }
                      className={`input-field ${errors.cardCvc ? 'border-red-400' : ''}`}
                      placeholder="123"
                      maxLength={4}
                    />
                    {errors.cardCvc && (
                      <p className="font-body text-xs text-red-500 mt-1">{errors.cardCvc}</p>
                    )}
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <aside className="lg:col-span-2">
            <div className="bg-parchment p-6 md:p-8 sticky top-28">
              <h2 className="font-display text-xl font-light mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.color}`}
                    className="flex items-center gap-3"
                  >
                    <div className="relative w-14 h-[70px] flex-shrink-0 bg-white overflow-hidden">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                      <div className="absolute -top-1 -right-1 bg-forest text-white text-2xs w-4 h-4 rounded-full flex items-center justify-center font-body">
                        {item.quantity}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-body text-xs font-medium text-ink leading-snug truncate">
                        {item.product.name}
                      </p>
                      <p className="font-body text-2xs text-muted mt-0.5">
                        {item.size} / {item.color}
                      </p>
                    </div>
                    <span className="font-body text-xs font-medium text-ink flex-shrink-0">
                      {formatPrice(
                        item.product.price * item.quantity,
                        item.product.priceUSD * item.quantity
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2 mb-4">
                <div className="flex justify-between">
                  <span className="font-body text-sm text-muted">Subtotal</span>
                  <span className="font-body text-sm text-ink">{displayTotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-body text-sm text-muted">Shipping</span>
                  <span className="font-body text-sm text-muted">TBD</span>
                </div>
              </div>

              <div className="border-t border-border pt-4 flex justify-between items-center mb-8">
                <span className="font-body font-medium text-ink">Total</span>
                <span className="font-display text-2xl font-semibold text-forest">
                  {displayTotal}
                </span>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Processing…
                  </span>
                ) : (
                  'Place Order'
                )}
              </button>

              <p className="font-body text-xs text-muted text-center mt-4 leading-relaxed">
                By placing your order you agree to our{' '}
                <Link href="/terms-and-conditions" className="underline underline-offset-2 hover:text-forest">
                  Terms & Conditions
                </Link>{' '}
                and{' '}
                <Link href="/privacy-policy" className="underline underline-offset-2 hover:text-forest">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </form>
    </div>
  )
}
