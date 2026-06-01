'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Product } from '@/data/products'
import { useCurrency } from '@/context/CurrencyContext'
import { useCart } from '@/context/CartContext'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { formatPrice } = useCurrency()
  const { addToCart } = useCart()
  const [added, setAdded] = useState(false)

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault()
    addToCart(product, 1, product.sizes[0], product.colors[0])
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="group relative">
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-parchment mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
              <span className="text-2xs font-body font-medium tracking-widest uppercase text-muted">
                Sold Out
              </span>
            </div>
          )}
          <div className="absolute top-3 left-3">
            <span className="text-2xs font-body tracking-widest uppercase text-muted bg-white/90 px-2 py-1 rounded-full">
              {product.category}
            </span>
          </div>
        </div>
      </Link>

      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link
            href={`/shop/${product.slug}`}
            className="block font-body font-medium text-sm text-ink hover:text-forest transition-colors duration-200 truncate"
          >
            {product.name}
          </Link>
          <p className="font-body text-sm text-muted mt-0.5">
            {formatPrice(product.price, product.priceUSD)}
          </p>
        </div>

        {product.inStock && (
          <button
            onClick={handleQuickAdd}
            className="flex-shrink-0 min-h-[44px] min-w-[44px] flex items-center justify-center border border-ink hover:bg-forest hover:border-forest hover:text-white transition-all duration-200 rounded-full text-ink"
            aria-label={`Add ${product.name} to cart`}
          >
            {added ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            )}
          </button>
        )}
      </div>
    </article>
  )
}
