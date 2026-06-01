'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useCart } from '@/context/CartContext'
import CurrencyToggle from '@/components/CurrencyToggle'

export default function Header() {
  const { cartCount } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-cream transition-shadow duration-300 ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link
              href="/"
              className="font-display text-xl md:text-2xl font-semibold tracking-widest uppercase text-ink hover:text-forest transition-colors duration-200"
            >
              Pet-Excess
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="/"
                className="font-body text-sm tracking-widest uppercase text-ink hover:text-forest transition-colors duration-200"
              >
                Home
              </Link>
              <Link
                href="/shop"
                className="font-body text-sm tracking-widest uppercase text-ink hover:text-forest transition-colors duration-200"
              >
                Shop
              </Link>
              <Link
                href="/contact"
                className="font-body text-sm tracking-widest uppercase text-ink hover:text-forest transition-colors duration-200"
              >
                Contact
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:block">
                <CurrencyToggle />
              </div>
              <Link
                href="/cart"
                className="relative flex items-center justify-center w-11 h-11 hover:text-forest transition-colors duration-200"
                aria-label={`Cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-forest text-white text-2xs font-body font-semibold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </Link>

              {/* Hamburger */}
              <button
                className="md:hidden flex flex-col justify-center items-center w-11 h-11 gap-1.5"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
              >
                <span className="w-5 h-px bg-ink block" />
                <span className="w-5 h-px bg-ink block" />
                <span className="w-3 h-px bg-ink block self-start" />
              </button>
            </div>
          </div>
        </div>

        {/* Thin bottom border */}
        <div className="h-px bg-border" />
      </header>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[100]">
          <div
            className="absolute inset-0 bg-ink/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-72 bg-cream flex flex-col animate-slide-in">
            <div className="flex items-center justify-between px-6 h-16 border-b border-border">
              <span className="font-display text-lg font-semibold tracking-widest uppercase">
                Menu
              </span>
              <button
                className="w-11 h-11 flex items-center justify-center"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="flex flex-col px-6 pt-8 gap-1">
              {[
                { href: '/', label: 'Home' },
                { href: '/shop', label: 'Shop' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-base tracking-widest uppercase py-4 border-b border-border/50 hover:text-forest transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-8 px-6">
              <CurrencyToggle />
            </div>

            <div className="mt-auto px-6 pb-8">
              <p className="font-body text-xs text-muted tracking-wide">
                care@petexcess.com
              </p>
              <p className="font-body text-xs text-muted mt-1">
                +234 904 318 4326
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
