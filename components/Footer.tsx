import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-forest text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="font-display text-2xl font-semibold tracking-widest uppercase mb-4">
              Pet-Excess
            </p>
            <p className="font-body text-sm text-forest-muted leading-relaxed">
              Contemporary fashion for the modern Nigerian wardrobe. Quality you can feel, style you can trust.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-body text-2xs tracking-superwide uppercase font-semibold mb-5 text-forest-muted">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/shop', label: 'Shop' },
                { href: '/contact', label: 'Contact' },
                { href: '/cart', label: 'Cart' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-body text-2xs tracking-superwide uppercase font-semibold mb-5 text-forest-muted">
              Policies
            </h3>
            <ul className="space-y-3">
              {[
                { href: '/shipping-policy', label: 'Shipping Policy' },
                { href: '/privacy-policy', label: 'Privacy Policy' },
                { href: '/terms-and-conditions', label: 'Terms & Conditions' },
                { href: '/refunds-policy', label: 'Refunds Policy' },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-body text-2xs tracking-superwide uppercase font-semibold mb-5 text-forest-muted">
              Contact Us
            </h3>
            <address className="not-italic space-y-3">
              <p className="font-body text-sm text-white/80 leading-relaxed">
                Flat 1, No. 13 Sapele Crescent,<br />
                Kaduna, Kaduna State
              </p>
              <p>
                <a
                  href="mailto:care@petexcess.com"
                  className="font-body text-sm text-white/80 hover:text-white transition-colors duration-200"
                >
                  care@petexcess.com
                </a>
              </p>
              <p>
                <a
                  href="tel:+2349043184326"
                  className="font-body text-sm text-white/80 hover:text-white transition-colors duration-200"
                >
                  +234 904 318 4326
                </a>
              </p>
              <div className="pt-1">
                <p className="font-body text-2xs tracking-widest uppercase text-forest-muted mb-1">
                  Business Hours
                </p>
                <p className="font-body text-sm text-white/80">Mon–Sat: 9am – 6pm</p>
                <p className="font-body text-sm text-white/80">Sunday: 12pm – 5pm</p>
              </div>
            </address>
          </div>
        </div>

        <div className="h-px bg-white/10 my-10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/50">
            © {year} Pet-Excess. All rights reserved.
          </p>
          <p className="font-body text-xs text-white/50">
            Made with care in Kaduna, Nigeria.
          </p>
        </div>
      </div>
    </footer>
  )
}
