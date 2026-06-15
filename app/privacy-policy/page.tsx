import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Pet-Excess privacy policy — how we collect, use, and protect your personal data.',
}

export default function PrivacyPolicyPage() {
  return (
    <div className="page-container max-w-3xl">
      <p className="section-label mb-3">Legal</p>
      <h1 className="page-heading mb-6">Privacy Policy</h1>
      <p className="font-body text-sm text-muted mb-10">Last updated: June 2025</p>

      <div>
        <Section title="Introduction">
          <p>
            Pet-Excess (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) is committed to protecting your personal data and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and make purchases from us. Please read this policy carefully. If you disagree with its terms, please discontinue use of the site.
          </p>
          <p>
            Our store is operated from Flat 1, No. 13 Sapele Crescent, Kaduna, Kaduna State, Nigeria. You may contact our data team at csteam@petexcess.com.
          </p>
        </Section>

        <Section title="Information We Collect">
          <p>We may collect the following types of personal information:</p>
          <ul>
            <li><strong>Identity data:</strong> Full name, as provided when placing an order or contacting us.</li>
            <li><strong>Contact data:</strong> Email address, phone number, delivery address.</li>
            <li><strong>Transaction data:</strong> Details of purchases, order history, and payment records (we do not store full card numbers — these are handled by our payment processor).</li>
            <li><strong>Technical data:</strong> IP address, browser type and version, pages visited, time spent on pages, referring URL, and other standard server log data.</li>
            <li><strong>Communication data:</strong> Messages sent to us via the contact form or by email.</li>
          </ul>
        </Section>

        <Section title="How We Use Your Information">
          <p>We use your personal data for the following purposes:</p>
          <ul>
            <li>Processing and fulfilling your orders, including dispatch and delivery.</li>
            <li>Communicating with you about your order, including confirmations, dispatch notifications, and returns.</li>
            <li>Responding to your enquiries and providing customer support.</li>
            <li>Sending marketing communications, where you have opted in to receive them.</li>
            <li>Improving our website and services based on how users interact with them.</li>
            <li>Complying with our legal obligations.</li>
          </ul>
        </Section>

        <Section title="Data Sharing">
          <p>
            We do not sell your personal data to third parties. We may share your information with:
          </p>
          <ul>
            <li><strong>Courier partners</strong> — to fulfil and deliver your order (name, address, and phone number).</li>
            <li><strong>Payment processors</strong> — to securely process your payment (handled directly by the payment processor; we do not store card details).</li>
            <li><strong>Service providers</strong> — who assist us in operating our website and business, under strict confidentiality agreements.</li>
            <li><strong>Legal authorities</strong> — where required by law or to protect our legal rights.</li>
          </ul>
        </Section>

        <Section title="Data Retention">
          <p>
            We retain your personal data for as long as necessary to provide our services and comply with legal obligations. Order records are retained for a minimum of 6 years for accounting and tax purposes. You may request deletion of your personal data at any time by contacting us at csteam@petexcess.com, subject to our legal retention requirements.
          </p>
        </Section>

        <Section title="Cookies">
          <p>
            Our website uses essential cookies to maintain your shopping cart and session. We do not currently use tracking or advertising cookies. By continuing to use our website, you consent to our use of essential cookies. You can adjust your browser settings to disable cookies, but this may affect the functionality of the site.
          </p>
        </Section>

        <Section title="Your Rights">
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your data, subject to legal obligations.</li>
            <li>Opt out of marketing communications at any time by clicking &quot;unsubscribe&quot; in any email we send.</li>
            <li>Withdraw consent where processing is based on consent.</li>
          </ul>
          <p>
            To exercise any of these rights, contact us at csteam@petexcess.com.
          </p>
        </Section>

        <Section title="Security">
          <p>
            We implement appropriate technical and organisational measures to protect your personal data from unauthorised access, disclosure, alteration, or destruction. All payment transactions are encrypted via SSL. However, no method of internet transmission is 100% secure, and we cannot guarantee absolute security.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            For any privacy-related enquiries, contact us at <Link href="/contact" className="text-forest underline">csteam@petexcess.com</Link>.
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
