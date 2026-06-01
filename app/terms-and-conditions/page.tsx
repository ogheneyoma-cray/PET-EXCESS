import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Pet-Excess terms and conditions of sale and website use.',
}

export default function TermsPage() {
  return (
    <div className="page-container max-w-3xl">
      <p className="section-label mb-3">Legal</p>
      <h1 className="page-heading mb-6">Terms &amp; Conditions</h1>
      <p className="font-body text-sm text-muted mb-10">Last updated: June 2025</p>

      <div>
        <Section title="1. Acceptance of Terms">
          <p>
            By accessing and using the Pet-Excess website (petexcess.com) and placing orders through our store, you accept and agree to be bound by these Terms and Conditions. If you do not agree to these terms, please do not use our website or services. These terms govern your use of the website and the purchase of products from Pet-Excess, operated from Flat 1, No. 13 Sapele Crescent, Kaduna, Kaduna State, Nigeria.
          </p>
        </Section>

        <Section title="2. Products and Pricing">
          <p>
            All products listed on our website are subject to availability. We reserve the right to discontinue any product at any time without notice. Prices are displayed in Nigerian Naira (NGN) and are inclusive of applicable taxes. Prices may change at any time, but changes will not affect orders already confirmed. While we make every effort to display accurate product images, colours may appear slightly different on screen due to monitor settings and photography conditions.
          </p>
        </Section>

        <Section title="3. Orders and Payment">
          <p>
            Placing an order constitutes an offer to purchase. An order is only confirmed when you receive an order confirmation email from us. We reserve the right to cancel or refuse any order for reasons including stock unavailability, payment failure, suspected fraud, or errors in pricing. Payment must be made in full at the time of ordering. We accept Visa, Mastercard, Verve, and bank transfer payments. All transactions are processed securely via our payment partner.
          </p>
        </Section>

        <Section title="4. Delivery">
          <p>
            We will make every effort to deliver within the estimated timeframes set out in our <Link href="/shipping-policy" className="text-forest underline">Shipping Policy</Link>. However, delivery dates are not guaranteed. We are not liable for delays caused by our courier partners, customs procedures, or events outside our reasonable control. Risk in the goods passes to you upon delivery.
          </p>
        </Section>

        <Section title="5. Returns and Refunds">
          <p>
            Your statutory rights are not affected by our returns policy. You have the right to return unworn, unwashed items with original tags attached within 14 days of delivery. Items must be in their original condition. We do not accept returns on items that appear to have been worn, washed, or damaged after delivery. Full details are set out in our <Link href="/refunds-policy" className="text-forest underline">Refunds Policy</Link>.
          </p>
        </Section>

        <Section title="6. Intellectual Property">
          <p>
            All content on this website, including text, photography, graphics, logos, and design, is the property of Pet-Excess or its licensors and is protected by applicable copyright and intellectual property law. You may not reproduce, distribute, or create derivative works from any content on this site without express written permission from Pet-Excess.
          </p>
        </Section>

        <Section title="7. Limitation of Liability">
          <p>
            To the fullest extent permitted by law, Pet-Excess shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website or products. Our total liability for any claim arising from a purchase shall not exceed the amount paid for the product(s) in question.
          </p>
        </Section>

        <Section title="8. Privacy">
          <p>
            Your personal data is processed in accordance with our <Link href="/privacy-policy" className="text-forest underline">Privacy Policy</Link>, which forms part of these Terms and Conditions.
          </p>
        </Section>

        <Section title="9. Governing Law">
          <p>
            These Terms and Conditions are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Nigeria.
          </p>
        </Section>

        <Section title="10. Changes to Terms">
          <p>
            We reserve the right to update these Terms and Conditions at any time. Changes will be posted on this page with an updated effective date. Your continued use of the website following any changes constitutes your acceptance of the revised terms.
          </p>
        </Section>

        <Section title="11. Contact">
          <p>
            For any questions regarding these Terms and Conditions, contact us at <Link href="/contact" className="text-forest underline">care@petexcess.com</Link> or +234 904 318 4326.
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
