'use client'

import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { getProductBySlug, products } from '@/data/products'
import { useCart } from '@/context/CartContext'
import { useCurrency } from '@/context/CurrencyContext'
import ProductCard from '@/components/ProductCard'

interface PageProps {
  params: { slug: string }
}

export default function ProductPage({ params }: PageProps) {
  const maybeProduct = getProductBySlug(params.slug)
  if (!maybeProduct) notFound()
  const product = maybeProduct

  const { addToCart } = useCart()
  const { formatPrice } = useCurrency()

  const [selectedSize, setSelectedSize] = useState(product.sizes[0])
  const [selectedColor, setSelectedColor] = useState(product.colors[0])
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const [activeImage, setActiveImage] = useState(0)

  function handleAddToCart() {
    addToCart(product, quantity, selectedSize, selectedColor)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4)

  return (
    <div className="page-container">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 mb-10 font-body text-xs text-muted">
        <Link href="/" className="hover:text-forest transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-forest transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-ink truncate max-w-[160px]">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-24">
        {/* Images */}
        <div className="flex flex-col gap-3">
          <div className="relative aspect-[3/4] bg-parchment overflow-hidden">
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {!product.inStock && (
              <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
                <span className="section-label">Sold Out</span>
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative flex-1 aspect-[3/4] overflow-hidden border-2 transition-colors duration-200 ${
                    activeImage === i ? 'border-forest' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} view ${i + 1}`}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-label mb-3">{product.category}</p>
          <h1 className="font-display text-3xl md:text-4xl font-light text-ink mb-3 leading-tight">
            {product.name}
          </h1>
          <p className="font-body text-2xl text-forest font-medium mb-6">
            {formatPrice(product.price, product.priceUSD)}
          </p>

          <p className="font-body text-sm text-muted leading-relaxed mb-8">
            {product.shortDescription}
          </p>

          <div className="space-y-6 mb-8">
            {/* Size */}
            <div>
              <p className="input-label">
                Size — <span className="font-normal normal-case text-muted tracking-normal">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] h-11 px-3 font-body text-sm border transition-colors duration-200 ${
                      selectedSize === size
                        ? 'bg-forest text-white border-forest'
                        : 'border-border text-ink hover:border-forest hover:text-forest'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div>
              <p className="input-label">
                Colour — <span className="font-normal normal-case text-muted tracking-normal">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`h-11 px-4 font-body text-xs border transition-colors duration-200 ${
                      selectedColor === color
                        ? 'bg-forest text-white border-forest'
                        : 'border-border text-ink hover:border-forest hover:text-forest'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div>
              <p className="input-label">Quantity</p>
              <div className="flex items-center border border-border w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-11 h-11 flex items-center justify-center text-ink hover:text-forest transition-colors duration-200"
                  aria-label="Decrease quantity"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                  </svg>
                </button>
                <span className="w-12 text-center font-body text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-11 h-11 flex items-center justify-center text-ink hover:text-forest transition-colors duration-200"
                  aria-label="Increase quantity"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* CTA */}
          {product.inStock ? (
            <button
              onClick={handleAddToCart}
              className="btn-primary w-full gap-2"
            >
              {added ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Added to Cart
                </>
              ) : (
                'Add to Cart'
              )}
            </button>
          ) : (
            <button disabled className="btn-primary w-full opacity-50 cursor-not-allowed">
              Out of Stock
            </button>
          )}

          {added && (
            <div className="mt-4 flex items-center justify-between bg-forest-pale border border-forest-muted px-4 py-3 animate-fade-in">
              <p className="font-body text-sm text-forest">{product.name} added to your cart.</p>
              <Link href="/cart" className="font-body text-xs tracking-widest uppercase text-forest underline underline-offset-2">
                View Cart
              </Link>
            </div>
          )}

          {/* Trust */}
          <div className="mt-6 pt-6 border-t border-border space-y-2">
            <div className="flex items-center gap-2 font-body text-xs text-muted">
              <svg className="w-4 h-4 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
              </svg>
              Nationwide delivery across Nigeria
            </div>
            <div className="flex items-center gap-2 font-body text-xs text-muted">
              <svg className="w-4 h-4 text-forest" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
              </svg>
              14-day returns on unworn items
            </div>
          </div>
        </div>
      </div>

      {/* Full Description */}
      <div className="mt-20 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-display text-2xl font-light mb-6">Product Details</h2>
          <p className="font-body text-sm text-muted leading-relaxed">{product.description}</p>
        </div>
        <div>
          <h2 className="font-display text-2xl font-light mb-6">Care & Composition</h2>
          <ul className="font-body text-sm text-muted space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-forest mt-0.5">—</span>
              Machine wash cold on gentle cycle
            </li>
            <li className="flex items-start gap-2">
              <span className="text-forest mt-0.5">—</span>
              Do not tumble dry — lay flat or hang to dry
            </li>
            <li className="flex items-start gap-2">
              <span className="text-forest mt-0.5">—</span>
              Cool iron on reverse if needed
            </li>
            <li className="flex items-start gap-2">
              <span className="text-forest mt-0.5">—</span>
              Do not bleach or dry clean
            </li>
            <li className="flex items-start gap-2">
              <span className="text-forest mt-0.5">—</span>
              Store folded in a cool, dry place
            </li>
          </ul>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div className="mt-20 md:mt-28">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="section-label mb-2">You May Also Like</p>
              <h2 className="font-display text-2xl font-light">More in {product.category}</h2>
            </div>
            <Link href="/shop" className="font-body text-xs tracking-widest uppercase text-forest underline underline-offset-2">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
