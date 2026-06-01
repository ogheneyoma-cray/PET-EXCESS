'use client'

import { useState, FormEvent } from 'react'

const faqs = [
  {
    q: 'How long does delivery take across Nigeria?',
    a: 'We deliver nationwide across all 36 states and the FCT. Standard delivery to major cities (Lagos, Abuja, Kano, Port Harcourt, Ibadan) typically takes 2–4 business days. Delivery to other states may take 4–7 business days depending on your location and the courier\'s routing. Once your order is dispatched, you will receive a tracking number via email and SMS so you can follow your package in real time.',
  },
  {
    q: 'What is your return and refund policy?',
    a: 'We accept returns on unworn, unwashed items with tags still attached within 14 days of delivery. To initiate a return, email us at care@petexcess.com with your order number and the reason for return. We will provide a return address and instructions. Once we receive and inspect the item, refunds are processed within 5–7 business days to the original payment method. Please note that original shipping costs are non-refundable unless the return is due to a fault on our part.',
  },
  {
    q: 'How do I know which size to order?',
    a: 'Each product page includes a size guide specific to that garment type. We recommend measuring your chest, waist, and hips and comparing against the size chart rather than ordering your usual size, as fit can vary between categories. Our pieces are generally true to size with a slight relaxed cut. If you are between sizes, we suggest sizing up for oversized and structured pieces and sizing down for form-fitting knits. If in doubt, email us at care@petexcess.com with your measurements and we will advise.',
  },
  {
    q: 'Do you accept payments in both Naira and foreign currencies?',
    a: 'Our primary currency is the Nigerian Naira (NGN). We accept payments via major debit and credit cards (Visa, Mastercard, Verve) as well as bank transfers. For your convenience, we display prices in both NGN and USD on our website using a regularly updated exchange rate — however, all transactions are processed in Naira. If you have a foreign card, your bank will apply their own exchange rate at the time of payment.',
  },
  {
    q: 'Can I modify or cancel my order after placing it?',
    a: 'We begin processing orders quickly to ensure fast dispatch, so modifications or cancellations are only possible within 2 hours of placing your order. To request a change, please contact us immediately at care@petexcess.com or call +234 904 318 4326 with your order number. After the 2-hour window, the order will have entered our fulfilment process and cannot be modified. In that case, you are welcome to return the item once received under our standard returns policy.',
  },
]

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  function set(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1000))
    setSubmitted(true)
    setLoading(false)
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="mb-16">
        <p className="section-label mb-3">Get in Touch</p>
        <h1 className="page-heading">Contact Us</h1>
        <p className="font-body text-muted mt-4 max-w-lg text-base">
          Questions about an order, sizing advice, or just want to say hello — we&apos;re here for it.
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-12 lg:gap-20 mb-24">
        {/* Form */}
        <div className="lg:col-span-3">
          {submitted ? (
            <div className="bg-forest-pale border border-forest-muted p-8 text-center">
              <div className="w-12 h-12 rounded-full bg-forest flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-display text-2xl font-light mb-2">Message sent!</h2>
              <p className="font-body text-sm text-muted">
                Thank you, {form.name}. We&apos;ll get back to you within 24 hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="input-label" htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => set('name', e.target.value)}
                  className="input-field"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="input-label" htmlFor="email">Email Address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => set('email', e.target.value)}
                  className="input-field"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="input-label" htmlFor="message">Message</label>
                <textarea
                  id="message"
                  required
                  rows={6}
                  value={form.message}
                  onChange={(e) => set('message', e.target.value)}
                  className="input-field resize-none"
                  placeholder="Tell us how we can help…"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full sm:w-auto"
              >
                {loading ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>

        {/* Store Details */}
        <aside className="lg:col-span-2 space-y-8">
          <div className="bg-parchment p-6 md:p-8">
            <h2 className="font-display text-xl font-light mb-6">Store Information</h2>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
                <div>
                  <p className="font-body text-2xs tracking-widest uppercase text-muted mb-1">Address</p>
                  <address className="not-italic font-body text-sm text-ink leading-relaxed">
                    Flat 1, No. 13 Sapele Crescent<br />
                    Kaduna, Kaduna State<br />
                    Nigeria
                  </address>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
                <div>
                  <p className="font-body text-2xs tracking-widest uppercase text-muted mb-1">Email</p>
                  <a href="mailto:care@petexcess.com" className="font-body text-sm text-ink hover:text-forest transition-colors">
                    care@petexcess.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
                <div>
                  <p className="font-body text-2xs tracking-widest uppercase text-muted mb-1">Phone</p>
                  <a href="tel:+2349043184326" className="font-body text-sm text-ink hover:text-forest transition-colors">
                    +234 904 318 4326
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-forest flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-body text-2xs tracking-widest uppercase text-muted mb-1">Business Hours</p>
                  <div className="font-body text-sm text-ink space-y-0.5">
                    <p>Monday – Friday: 9:00am – 6:00pm</p>
                    <p>Saturday: 10:00am – 5:00pm</p>
                    <p>Sunday: 12:00pm – 4:00pm</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* FAQ */}
      <div>
        <div className="mb-10">
          <p className="section-label mb-3">Frequently Asked Questions</p>
          <h2 className="font-display text-3xl md:text-4xl font-light">
            Common questions answered
          </h2>
        </div>

        <div className="max-w-3xl space-y-0 border-t border-border">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-border">
              <button
                className="w-full flex items-start justify-between gap-4 py-5 text-left min-h-[44px]"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                aria-expanded={openFaq === i}
              >
                <span className="font-body font-medium text-sm text-ink pr-4">
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center text-forest mt-0.5">
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${openFaq === i ? 'rotate-45' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              {openFaq === i && (
                <div className="pb-5 pr-8">
                  <p className="font-body text-sm text-muted leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
