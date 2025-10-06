import { Header } from '@/components/Header';
import Footer from '@/components/Footer';

export default function Privacy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto prose prose-orange dark:prose-invert">
          <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">NDPR Privacy Policy</h2>
            <p className="text-muted-foreground">
              ABC Shop is committed to protecting your privacy in accordance with the Nigeria Data Protection Regulation (NDPR). This policy explains how we collect, use, and safeguard your personal information.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">1. Information We Collect</h3>
            <p className="text-muted-foreground mb-3">We collect the following types of information:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Billing and shipping addresses</li>
              <li>Payment information (processed securely through third-party providers)</li>
              <li>Purchase history and preferences</li>
              <li>Device and browsing information</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">2. How We Use Your Information</h3>
            <p className="text-muted-foreground mb-3">Your information is used to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Communicate about your purchases and account</li>
              <li>Provide customer support</li>
              <li>Improve our services and user experience</li>
              <li>Send promotional offers (with your consent)</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">3. NDPR Compliance</h3>
            <p className="text-muted-foreground">
              In compliance with the Nigeria Data Protection Regulation (NDPR), we ensure that your data is processed lawfully, fairly, and transparently. We implement appropriate security measures to protect your personal information.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">4. Data Security</h3>
            <p className="text-muted-foreground">
              We employ industry-standard security measures to protect your information from unauthorized access, disclosure, alteration, or destruction. All payment information is encrypted using SSL technology.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">5. Your Rights</h3>
            <p className="text-muted-foreground mb-3">Under NDPR, you have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Access your personal data</li>
              <li>Request correction of inaccurate data</li>
              <li>Request deletion of your data</li>
              <li>Object to processing of your data</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with NITDA</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">6. Data Retention</h3>
            <p className="text-muted-foreground">
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy or as required by law.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">7. Cookies</h3>
            <p className="text-muted-foreground">
              We use cookies and similar technologies to enhance your browsing experience, analyze site traffic, and personalize content. You can control cookie preferences through your browser settings.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">8. Third-Party Services</h3>
            <p className="text-muted-foreground">
              We may share your information with trusted third-party service providers who assist in operating our platform, conducting business, or serving you. These parties are obligated to keep your information confidential.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">9. Changes to This Policy</h3>
            <p className="text-muted-foreground">
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page with an updated revision date.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">10. Contact Us</h3>
            <p className="text-muted-foreground">
              If you have questions about this privacy policy or wish to exercise your rights, please contact our Data Protection Officer at privacy@abcshop.com.
            </p>
          </section>

          <p className="text-sm text-muted-foreground italic mt-8">
            Last updated: January 2024
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
