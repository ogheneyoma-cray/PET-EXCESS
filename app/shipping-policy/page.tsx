import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Shipping Policy',
  description: 'Pet-Excess shipping policy — delivery times, costs, and coverage across Nigeria.',
}

export default function ShippingPolicyPage() {
  return (
    <div className="page-container max-w-3xl">
      <p className="section-label mb-3">Legal</p>
      <h1 className="page-heading mb-6">Shipping Policy</h1>
      <p className="font-body text-sm text-muted mb-10">Last updated: June 2025</p>

      <div className="prose-custom">
        <Section title="Overview">
          <p>
            Pet-Excess is a physical retail and online fashion store based at Flat 1, No. 13 Sapele Crescent, Kaduna, Kaduna State, Nigeria. We ship orders to all 36 states of Nigeria and the Federal Capital Territory (FCT). This policy explains how and when your order will be delivered, associated costs, and what to do if there is a problem with your delivery.
          </p>
        </Section>

        <Section title="Order Processing Times">
          <p>
            All orders are processed within <strong>1–2 business days</strong> of receiving payment confirmation. Orders placed on weekends or public holidays will begin processing on the next working business day. During peak periods (e.g., festive seasons, sale events), processing times may extend to 3–4 business days, and we will communicate any delays via email.
          </p>
          <p>
            You will receive an order confirmation email immediately after placing your order, followed by a dispatch notification email with tracking information once your package has been collected by our courier partner.
          </p>
        </Section>

        <Section title="Delivery Timeframes">
          <p>Estimated delivery timeframes from the date of dispatch:</p>
          <ul>
            <li><strong>Lagos, Abuja, Kano, Port Harcourt, Ibadan:</strong> 2–4 business days</li>
            <li><strong>Other state capitals:</strong> 3–5 business days</li>
            <li><strong>Rural areas and remote towns:</strong> 5–8 business days</li>
          </ul>
          <p>
            These are estimates and not guarantees. Delivery times may be affected by courier delays, weather, traffic conditions, or public holidays. Pet-Excess is not liable for delays caused by factors outside our control once the package has been handed to the courier.
          </p>
        </Section>

        <Section title="Shipping Costs">
          <p>
            Shipping costs are calculated at checkout based on your delivery location and the total weight of your order. You will see the exact shipping cost before confirming your payment. We periodically offer free shipping promotions — these will be communicated on our website and by email to subscribers.
          </p>
        </Section>

        <Section title="Tracking Your Order">
          <p>
            Once your order is dispatched, you will receive an email and SMS notification containing your tracking number and a link to the courier&apos;s tracking portal. You can use this to monitor your delivery in real time. If you have not received tracking information within 3 business days of placing your order, please contact us at care@petexcess.com.
          </p>
        </Section>

        <Section title="Failed Delivery Attempts">
          <p>
            If our courier is unable to deliver your order (e.g., no one is available at the address), they will typically leave a notification and attempt re-delivery. After two failed attempts, the package may be returned to our premises. In such cases, we will contact you to arrange re-dispatch — a second shipping fee may apply.
          </p>
          <p>
            To avoid failed delivery, please ensure your delivery address is complete and accurate, and that a responsible adult is available to receive the package during business hours.
          </p>
        </Section>

        <Section title="Damaged or Lost Parcels">
          <p>
            If your order arrives damaged, please photograph the packaging and the damaged item(s) immediately and email them to care@petexcess.com within 48 hours of delivery. We will investigate and, where the damage occurred during transit, arrange a replacement or full refund at no cost to you.
          </p>
          <p>
            If your tracking shows your parcel as delivered but you have not received it, please first check with neighbours and your building management, then contact us. We will raise a claim with the courier on your behalf. Lost parcels confirmed by the courier will be replaced or refunded.
          </p>
        </Section>

        <Section title="Contact Us">
          <p>
            For any shipping enquiries, contact our team at <Link href="/contact" className="text-forest underline">care@petexcess.com</Link> or call +234 904 318 4326.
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
