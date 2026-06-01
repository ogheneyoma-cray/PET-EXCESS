import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Refunds Policy',
  description: 'Pet-Excess returns and refunds policy — how to return items and receive a refund.',
}

export default function RefundsPolicyPage() {
  return (
    <div className="page-container max-w-3xl">
      <p className="section-label mb-3">Legal</p>
      <h1 className="page-heading mb-6">Refunds Policy</h1>
      <p className="font-body text-sm text-muted mb-10">Last updated: June 2025</p>

      <div>
        <Section title="Our Returns Commitment">
          <p>
            At Pet-Excess, we want you to love every piece you receive. If something isn&apos;t right, we make it straightforward to return. This policy applies to all purchases made through our website. Your statutory rights under Nigerian consumer protection law are not limited by this policy.
          </p>
        </Section>

        <Section title="Return Window">
          <p>
            You may return eligible items within <strong>14 calendar days</strong> of the delivery date. Returns requested after 14 days will not be accepted unless the item is faulty or was incorrectly sent. To initiate a return, you must notify us before the 14-day window closes by emailing care@petexcess.com with your order number and reason for return.
          </p>
        </Section>

        <Section title="Eligible Items">
          <p>To be eligible for a return, items must be:</p>
          <ul>
            <li>Unworn and unwashed, in the same condition as received.</li>
            <li>With all original tags still attached.</li>
            <li>In their original packaging where possible.</li>
            <li>Free from perfume, deodorant, makeup, or any other marks or odours.</li>
          </ul>
          <p>
            We reserve the right to refuse returns that do not meet these conditions. If a returned item does not meet the eligibility criteria, it will be returned to you and no refund will be issued.
          </p>
        </Section>

        <Section title="Non-Returnable Items">
          <p>The following items cannot be returned:</p>
          <ul>
            <li>Items marked as &quot;Final Sale&quot; at the time of purchase.</li>
            <li>Items that have been worn, washed, altered, or damaged by the customer.</li>
            <li>Accessories such as earrings and intimate items for hygiene reasons.</li>
          </ul>
        </Section>

        <Section title="Return Process">
          <p>To return an item, follow these steps:</p>
          <ol>
            <li>Email care@petexcess.com with your order number, the item(s) you wish to return, and the reason for return.</li>
            <li>We will respond within 1–2 business days with return instructions and a return address.</li>
            <li>Package the item securely and ship to the address provided. We recommend using a tracked service, as we cannot be responsible for items lost in return transit.</li>
            <li>Share the tracking number with us so we can monitor the return.</li>
          </ol>
          <p>
            Return shipping costs are at the customer&apos;s expense, except where the return is due to a fault or error on our part, in which case we will cover the return shipping cost.
          </p>
        </Section>

        <Section title="Refunds">
          <p>
            Once we receive and inspect your return, we will notify you by email of the outcome. If your return is approved, a refund will be processed to your original payment method within <strong>5–7 business days</strong>. The time for the refund to appear in your account depends on your bank or card provider.
          </p>
          <p>
            Original shipping costs are non-refundable unless the return is due to a fault or error on our part. If you received a free shipping promotion, the actual shipping cost we incurred may be deducted from your refund.
          </p>
        </Section>

        <Section title="Faulty or Incorrect Items">
          <p>
            If you receive a faulty, damaged, or incorrectly sent item, please contact us within <strong>48 hours of delivery</strong> with photographs of the issue. We will arrange a replacement or full refund, including any shipping costs, at no charge to you. Do not return faulty items without first contacting us, as we will need to provide a prepaid return label or arrange collection.
          </p>
        </Section>

        <Section title="Exchanges">
          <p>
            We do not currently process direct exchanges. If you would like a different size or colour, please return your item for a refund and place a new order. This ensures the fastest resolution and guarantees availability of the item you want.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            For any returns or refunds enquiries, contact us at <Link href="/contact" className="text-forest underline">care@petexcess.com</Link> or +234 904 318 4326.
          </p>
        </Section>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="font-display text-2xl font-light text-ink mb-4">{title}</h2>
      <div className="font-body text-sm text-muted leading-relaxed space-y-3">{children}</div>
    </div>
  )
}
