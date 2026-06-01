import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'
import { featuredProducts } from '@/data/products'

export const metadata: Metadata = {
  title: 'Pet-Excess — Contemporary Nigerian Fashion',
  description:
    'Shop the latest contemporary fashion from Pet-Excess. Quality clothing and accessories for the modern Nigerian wardrobe.',
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-parchment">
        {/* Background image */}
        <div className="absolute inset-0">
          <Image
            src="https://picsum.photos/seed/pex-hero/1400/900"
            alt="Pet-Excess fashion hero"
            fill
            priority
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-parchment via-parchment/95 to-parchment/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-2xl">
            <p className="section-label mb-6 animate-fade-up">
              New Season — 2025 Collection
            </p>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-ink leading-[0.92] tracking-tight mb-8 animate-fade-up [animation-delay:0.1s] opacity-0">
              Dress
              <br />
              <em className="italic text-forest">With</em>
              <br />
              Intention.
            </h1>
            <p className="font-body text-base md:text-lg text-muted leading-relaxed mb-10 max-w-md animate-fade-up [animation-delay:0.2s] opacity-0">
              Contemporary fashion crafted for the modern Nigerian wardrobe. Each piece chosen for quality, longevity, and that effortless confidence that comes from wearing something truly right.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:0.3s] opacity-0">
              <Link href="/shop" className="btn-primary">
                Shop the Collection
              </Link>
              <Link href="/contact" className="btn-outline">
                Get in Touch
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in [animation-delay:0.8s] opacity-0">
          <span className="section-label text-[10px]">Scroll</span>
          <div className="w-px h-10 bg-forest/30 overflow-hidden">
            <div className="w-full h-1/2 bg-forest animate-[scroll-line_1.8s_ease-in-out_infinite]" />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <p className="section-label mb-3">Featured Pieces</p>
            <h2 className="font-display text-3xl md:text-4xl font-light text-ink">
              Selected for you
            </h2>
          </div>
          <Link
            href="/shop"
            className="font-body text-sm tracking-widest uppercase text-forest hover:text-forest-light underline underline-offset-4 transition-colors duration-200 self-start sm:self-auto"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-6 md:gap-y-14">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Brand Story */}
      <section className="bg-forest text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
            <div>
              <p className="font-body text-2xs tracking-superwide uppercase font-medium text-forest-muted mb-6">
                Our Philosophy
              </p>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8">
                Fashion that<br />
                <em className="italic">works harder</em><br />
                than you do.
              </h2>
              <Link
                href="/shop"
                className="inline-flex items-center justify-center bg-white text-forest font-body font-medium text-sm tracking-widest uppercase px-8 py-4 min-h-[52px] hover:bg-forest-pale transition-colors duration-200"
              >
                Explore the Collection
              </Link>
            </div>

            <div className="font-body text-white/75 leading-relaxed space-y-4 text-base">
              <p>
                Pet-Excess was born from a simple frustration: the difficulty of finding fashion that genuinely understood the Nigerian context. Pieces that could handle the climate, the rhythm of daily life, the need to look polished in a business meeting and effortlessly cool at a weekend gathering — all without requiring a change of wardrobe.
              </p>
              <p>
                We curate every piece with that question in mind. Is it made well enough to last? Does it work across contexts? Will it still look considered three years from now? We refuse to stock anything that answers no to any of these. The result is a tightly edited collection of pieces that earn their place.
              </p>
              <p>
                Based in Kaduna, we serve customers across Nigeria. We believe in honest pricing, transparent communication, and the simple idea that when you dress well, everything else flows a little easier. Style is not a luxury — it is a language. And we want to help you speak it fluently.
              </p>
              <p>
                Each piece in our store has been personally selected by our team, with attention paid to fabric quality, construction standards, and how it performs over multiple wears and washes. We source from established makers who share our commitment to longevity over disposability.
              </p>
              <p>
                We believe the most sustainable wardrobe is one built slowly, with intention — pieces chosen for keeps, not for seasons. That is the Pet-Excess approach, and it is the standard we hold every garment to before it reaches you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-24">
        <p className="section-label text-center mb-12">Shop by Category</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: 'Tops', seed: 'pex-cat-tops' },
            { name: 'Bottoms', seed: 'pex-cat-bottoms' },
            { name: 'Dresses', seed: 'pex-cat-dresses' },
            { name: 'Outerwear', seed: 'pex-cat-outer' },
          ].map((cat) => (
            <Link
              key={cat.name}
              href={`/shop?category=${cat.name.toLowerCase()}`}
              className="group relative aspect-[3/4] overflow-hidden bg-parchment"
            >
              <Image
                src={`https://picsum.photos/seed/${cat.seed}/400/530`}
                alt={cat.name}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 font-display text-2xl font-light text-white tracking-wide">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12" />
                  </svg>
                ),
                title: 'Nationwide Delivery',
                desc: 'We ship to every state in Nigeria.',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                ),
                title: 'Quality Guaranteed',
                desc: 'Every piece is inspected before dispatch.',
              },
              {
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
                  </svg>
                ),
                title: '14-Day Returns',
                desc: 'Not happy? Return it within 14 days.',
              },
            ].map((badge) => (
              <div key={badge.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-forest-pale flex items-center justify-center text-forest">
                  {badge.icon}
                </div>
                <div>
                  <p className="font-body font-medium text-sm text-ink mb-1">{badge.title}</p>
                  <p className="font-body text-sm text-muted">{badge.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
