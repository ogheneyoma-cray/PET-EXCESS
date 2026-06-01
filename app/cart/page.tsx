'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'
import { useCurrency } from '@/context/CurrencyContext'
import { formatNGN, formatUSD } from '@/data/products'

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, cartTotal, cartTotalUSD, cartCount } = useCart()
  const { currency, formatPrice } = useCurrency()

  const displayTotal = currency === 'NGN' ? formatNGN(cartTotal) : formatUSD(cartTotalUSD)

  if (items.length === 0) {
    return (
      <div className="page-container flex flex-col items-center justify-center text-center py-24">
        <div className="w-16 h-16 rounded-full bg-forest-pale flex items-center justify-center mb-6">
          <svg className="w-7 h-7 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
          </svg>
        </div>
        <h1 className="font-display text-3xl font-light mb-3">Your cart is empty</h1>
        <p className="font-body text-sm text-muted mb-8 max-w-sm">
          You haven&apos;t added any items yet. Browse the collection to find pieces you love.
        </p>
        <Link href="/shop" className="btn-primary">
          Shop Now
        </Link>
      </div>
    )
  }

  return (
    <div className="page-container">
      <div className="mb-10">
        <p className="section-label mb-2">Your Bag</p>
        <h1 className="page-heading">
          Cart{' '}
          <span className="font-body text-muted font-normal text-2xl md:text-3xl">
            ({cartCount} {cartCount === 1 ? 'item' : 'items'})
          </span>
        </h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-10 lg:gap-16">
        {/* Items */}
        <div className="lg:col-span-2 space-y-0">
          {/* Table header */}
          <div className="hidden md:grid grid-cols-[auto_1fr_auto_auto] gap-4 items-center pb-4 border-b border-border">
            <span className="font-body text-2xs tracking-widest uppercase text-muted">Item</span>
            <span />
            <span className="font-body text-2xs tracking-widest uppercase text-muted text-center">Quantity</span>
            <span className="font-body text-2xs tracking-widest uppercase text-muted text-right">Price</span>
          </div>

          {items.map((item, idx) => (
            <div
              key={`${item.product.id}-${item.size}-${item.color}`}
              className={`grid grid-cols-[80px_1fr] md:grid-cols-[80px_1fr_auto_auto] gap-4 items-start py-6 border-b border-border ${idx === 0 ? '' : ''}`}
            >
              {/* Image */}
              <Link href={`/shop/${item.product.slug}`} className="relative aspect-[3/4] bg-parchment overflow-hidden block">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </Link>

              {/* Info */}
              <div className="flex flex-col gap-1">
                <Link
                  href={`/shop/${item.product.slug}`}
                  className="font-body font-medium text-sm text-ink hover:text-forest transition-colors"
                >
                  {item.product.name}
                </Link>
                <p className="font-body text-xs text-muted">
                  {item.size} / {item.color}
                </p>
                <p className="font-body text-sm text-forest font-medium mt-1 md:hidden">
                  {formatPrice(item.product.price * item.quantity, item.product.priceUSD * item.quantity)}
                </p>

                {/* Qty on mobile */}
                <div className="flex items-center gap-3 mt-3 md:hidden">
                  <div className="flex items-center border border-border">
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                      className="w-9 h-9 flex items-center justify-center text-ink hover:text-forest"
                      aria-label="Decrease"
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                      </svg>
                    </button>
                    <span className="w-8 text-center font-body text-sm">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                      className="w-9 h-9 flex items-center justify-center text-ink hover:text-forest"
                      aria-label="Increase"
                    >
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                    className="font-body text-xs text-muted hover:text-red-500 transition-colors underline underline-offset-2"
                  >
                    Remove
                  </button>
                </div>
              </div>

              {/* Qty on desktop */}
              <div className="hidden md:flex flex-col items-center gap-3">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity - 1)}
                    className="w-10 h-10 flex items-center justify-center text-ink hover:text-forest transition-colors"
                    aria-label="Decrease"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                    </svg>
                  </button>
                  <span className="w-10 text-center font-body text-sm">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.product.id, item.size, item.color, item.quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-ink hover:text-forest transition-colors"
                    aria-label="Increase"
                  >
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </button>
                </div>
                <button
                  onClick={() => removeFromCart(item.product.id, item.size, item.color)}
                  className="font-body text-xs text-muted hover:text-red-500 transition-colors"
                >
                  Remove
                </button>
              </div>

              {/* Price desktop */}
              <div className="hidden md:block text-right">
                <p className="font-body text-sm font-medium text-ink">
                  {formatPrice(
                    item.product.price * item.quantity,
                    item.product.priceUSD * item.quantity
                  )}
                </p>
                <p className="font-body text-xs text-muted mt-0.5">
                  {formatPrice(item.product.price, item.product.priceUSD)} each
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-parchment p-6 md:p-8">
            <h2 className="font-display text-2xl font-light mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="font-body text-sm text-muted">
                  Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                </span>
                <span className="font-body text-sm text-ink font-medium">{displayTotal}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-body text-sm text-muted">Shipping</span>
                <span className="font-body text-sm text-muted">Calculated at checkout</span>
              </div>
            </div>

            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-body font-medium text-ink">Total</span>
                <span className="font-display text-2xl font-semibold text-forest">{displayTotal}</span>
              </div>
            </div>

            <Link href="/checkout" className="btn-primary w-full text-center block">
              Proceed to Checkout
            </Link>

            <Link
              href="/shop"
              className="block text-center font-body text-sm tracking-widest uppercase text-muted hover:text-forest transition-colors mt-4 py-2"
            >
              Continue Shopping
            </Link>
          </div>

          <div className="mt-4 flex items-center gap-2 font-body text-xs text-muted px-1">
            <svg className="w-4 h-4 text-forest flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            Secure checkout. Your payment info is protected.
          </div>
        </div>
      </div>
    </div>
  )
}
