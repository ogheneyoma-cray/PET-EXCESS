import type { Metadata } from 'next'
import ProductCard from '@/components/ProductCard'
import { products } from '@/data/products'

export const metadata: Metadata = {
  title: 'Shop',
  description:
    'Browse the full Pet-Excess fashion collection. Contemporary clothing and accessories for the modern Nigerian wardrobe.',
}

export default function ShopPage() {
  const categories = ['All', ...Array.from(new Set(products.map((p) => p.category)))]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-12 md:mb-16">
        <p className="section-label mb-3">Full Collection</p>
        <h1 className="page-heading">The Shop</h1>
        <p className="font-body text-muted mt-4 max-w-lg">
          {products.length} pieces — every one chosen for quality and longevity.
        </p>
      </div>

      {/* Filter Tabs (visual only, no JS filter for simplicity) */}
      <div className="flex flex-wrap gap-2 mb-10 border-b border-border pb-6">
        {categories.map((cat, i) => (
          <button
            key={cat}
            className={`font-body text-xs tracking-widest uppercase px-4 py-2 rounded-full border transition-colors duration-200 min-h-[44px] ${
              i === 0
                ? 'bg-forest text-white border-forest'
                : 'border-border text-muted hover:border-forest hover:text-forest'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Bottom note */}
      <div className="mt-20 text-center">
        <p className="font-body text-sm text-muted">
          Showing all {products.length} products · More pieces arriving soon.
        </p>
      </div>
    </div>
  )
}
