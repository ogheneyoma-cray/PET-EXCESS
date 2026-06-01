import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Order Confirmed',
  description: 'Your Pet-Excess order has been placed successfully.',
}

interface PageProps {
  searchParams: { order?: string }
}

export default function OrderConfirmationPage({ searchParams }: PageProps) {
  const orderNumber = searchParams.order ?? 'PE-XXXXXX'

  return (
    <div className="page-container flex flex-col items-center text-center py-16 md:py-24 max-w-2xl mx-auto">
      {/* Success icon */}
      <div className="w-20 h-20 rounded-full bg-forest flex items-center justify-center mb-8 animate-fade-up">
        <svg
          className="w-9 h-9 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <p className="section-label mb-4 animate-fade-up [animation-delay:0.1s] opacity-0">
        Order Confirmed
      </p>
      <h1 className="font-display text-4xl md:text-5xl font-light text-ink mb-4 animate-fade-up [animation-delay:0.15s] opacity-0">
        Thank you for your order!
      </h1>

      <div className="bg-forest-pale border border-forest-muted px-8 py-5 mb-8 animate-fade-up [animation-delay:0.2s] opacity-0">
        <p className="font-body text-xs tracking-widest uppercase text-muted mb-1">
          Your order number
        </p>
        <p className="font-display text-3xl font-semibold text-forest">{orderNumber}</p>
      </div>

      <div className="font-body text-sm text-muted leading-relaxed mb-10 max-w-md space-y-3 animate-fade-up [animation-delay:0.25s] opacity-0">
        <p>
          We&apos;ve received your order and are preparing it for dispatch. You will receive a confirmation email with tracking information once your order has shipped.
        </p>
        <p>
          If you have any questions about your order, please contact us at{' '}
          <a
            href="mailto:care@petexcess.com"
            className="text-forest underline underline-offset-2"
          >
            care@petexcess.com
          </a>{' '}
          or call{' '}
          <a href="tel:+2349043184326" className="text-forest underline underline-offset-2">
            +234 904 318 4326
          </a>{' '}
          quoting your order number.
        </p>
      </div>

      {/* Timeline */}
      <div className="w-full bg-parchment p-6 md:p-8 text-left mb-10 animate-fade-up [animation-delay:0.3s] opacity-0">
        <h2 className="font-display text-xl font-light mb-6">What happens next?</h2>
        <ol className="relative border-l border-forest-muted ml-3 space-y-6">
          {[
            {
              title: 'Order Received',
              desc: 'Your order has been received and payment confirmed.',
              done: true,
            },
            {
              title: 'Picking & Packing',
              desc: 'We are preparing your items for dispatch. This usually takes 1–2 business days.',
              done: false,
            },
            {
              title: 'Dispatched',
              desc: 'Your order will be handed to our courier partner and you will receive tracking details.',
              done: false,
            },
            {
              title: 'Delivered',
              desc: 'Your order arrives at your door. Delivery typically takes 2–5 business days nationwide.',
              done: false,
            },
          ].map((step) => (
            <li key={step.title} className="ml-6">
              <span
                className={`absolute -left-3 w-6 h-6 rounded-full flex items-center justify-center border-2 ${
                  step.done
                    ? 'bg-forest border-forest'
                    : 'bg-white border-forest-muted'
                }`}
              >
                {step.done && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </span>
              <p className={`font-body text-sm font-medium ${step.done ? 'text-forest' : 'text-ink'}`}>
                {step.title}
              </p>
              <p className="font-body text-xs text-muted mt-0.5">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 animate-fade-up [animation-delay:0.35s] opacity-0">
        <Link href="/shop" className="btn-primary">
          Continue Shopping
        </Link>
        <Link href="/contact" className="btn-outline">
          Contact Support
        </Link>
      </div>
    </div>
  )
}
