import { Header } from '@/components/Header';
import Footer from '@/components/Footer';

export default function Terms() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto prose prose-orange dark:prose-invert">
          <h1 className="text-4xl font-bold mb-6">Terms & Conditions</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">ABC Shop Terms & Conditions</h2>
            <p className="text-muted-foreground">
              Welcome to ABC Shop! By accessing and using our e-commerce platform, you agree to comply with and be bound by the following terms and conditions. Please review them carefully.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">1. Naija Rules Apply</h3>
            <p className="text-muted-foreground">
              ABC Shop operates in accordance with Nigerian laws and regulations. All transactions, disputes, and resolutions are subject to Nigerian jurisdiction.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">2. Account Registration</h3>
            <p className="text-muted-foreground">
              You must provide accurate and complete information during registration. You are responsible for maintaining the confidentiality of your account credentials.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">3. Product Information</h3>
            <p className="text-muted-foreground">
              We strive to provide accurate product descriptions and images. However, we do not guarantee that all information is error-free. Prices are subject to change without notice.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">4. Payment Terms</h3>
            <p className="text-muted-foreground">
              All payments must be made in Nigerian Naira (₦). We accept various payment methods including cards, bank transfers, and mobile money. Payment must be completed before order processing.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">5. Delivery</h3>
            <p className="text-muted-foreground">
              Delivery times vary by location. We aim to deliver within Lagos and Abuja within 1-3 business days. Other locations may take 3-7 business days.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">6. Returns & Refunds</h3>
            <p className="text-muted-foreground">
              Please refer to our Returns Policy for detailed information on returns and refunds. Generally, items can be returned within 30 days of delivery.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">7. User Conduct</h3>
            <p className="text-muted-foreground">
              You agree not to use our platform for any unlawful purposes or in ways that could harm ABC Shop or other users.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">8. Changes to Terms</h3>
            <p className="text-muted-foreground">
              ABC Shop reserves the right to modify these terms at any time. Continued use of the platform after changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">9. Contact Information</h3>
            <p className="text-muted-foreground">
              For questions about these terms, please contact us through our support page or via email at legal@abcshop.com.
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
