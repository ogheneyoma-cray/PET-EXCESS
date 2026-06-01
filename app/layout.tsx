import type { Metadata } from 'next'
import { Cormorant_Garamond, DM_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { CartProvider } from '@/context/CartContext'
import { CurrencyProvider } from '@/context/CurrencyContext'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Pet-Excess — Contemporary Fashion',
    template: '%s | Pet-Excess',
  },
  description:
    'Pet-Excess is a contemporary Nigerian fashion brand offering quality, thoughtful clothing and accessories for the modern wardrobe. Shop our latest collection.',
  keywords: ['fashion', 'clothing', 'Nigeria', 'Kaduna', 'contemporary', 'style', 'pet-excess'],
  openGraph: {
    title: 'Pet-Excess — Contemporary Fashion',
    description: 'Quality, thoughtful fashion for the modern Nigerian wardrobe.',
    type: 'website',
    locale: 'en_NG',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="flex flex-col min-h-screen">
        <CurrencyProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  )
}
