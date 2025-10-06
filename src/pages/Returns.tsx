import { Header } from '@/components/Header';
import Footer from '@/components/Footer';

export default function Returns() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto prose prose-orange dark:prose-invert">
          <h1 className="text-4xl font-bold mb-6">Return Policy</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">30-Day Return Policy</h2>
            <p className="text-muted-foreground">
              At ABC Shop, we want you to be completely satisfied with your purchase. If you're not happy with your order, we offer a hassle-free 30-day return policy.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">1. Return Eligibility</h3>
            <p className="text-muted-foreground mb-3">Items are eligible for return if they meet the following conditions:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Returned within 30 days of delivery</li>
              <li>In original condition with tags attached</li>
              <li>Unused and unwashed (for clothing)</li>
              <li>In original packaging (for electronics)</li>
              <li>Accompanied by proof of purchase</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">2. Non-Returnable Items</h3>
            <p className="text-muted-foreground mb-3">The following items cannot be returned:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Perishable goods (food items)</li>
              <li>Intimate apparel and swimwear</li>
              <li>Personal care items</li>
              <li>Customized or personalized products</li>
              <li>Digital downloads or gift cards</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">3. How to Initiate a Return</h3>
            <p className="text-muted-foreground mb-3">To start a return:</p>
            <ol className="list-decimal pl-6 text-muted-foreground space-y-2">
              <li>Log into your ABC Shop account</li>
              <li>Go to "Order History" and select the order</li>
              <li>Click "Request Return" and select the reason</li>
              <li>Print the return label provided</li>
              <li>Pack the item securely in its original packaging</li>
              <li>Drop off at any of our pickup locations or schedule a pickup</li>
            </ol>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">4. Return Shipping</h3>
            <p className="text-muted-foreground">
              For defective or incorrect items, ABC Shop will cover return shipping costs. For change-of-mind returns, customers are responsible for return shipping fees.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">5. Refund Process</h3>
            <p className="text-muted-foreground mb-3">Once we receive and inspect your return:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Approved returns are processed within 3-5 business days</li>
              <li>Refunds are issued to the original payment method</li>
              <li>Bank processing may take an additional 5-10 business days</li>
              <li>You will receive an email confirmation once the refund is processed</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">6. Exchanges</h3>
            <p className="text-muted-foreground">
              We currently don't offer direct exchanges. To exchange an item, please return it for a refund and place a new order for the desired product.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">7. Damaged or Defective Items</h3>
            <p className="text-muted-foreground">
              If you receive a damaged or defective item, please contact us within 48 hours of delivery with photos. We will arrange a free return and send a replacement or issue a full refund, including shipping costs.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">8. Late or Missing Refunds</h3>
            <p className="text-muted-foreground">
              If you haven't received your refund within the expected timeframe, please check your bank account and contact your credit card company. If you've done this and still haven't received your refund, contact us at support@abcshop.com.
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">9. Pickup Locations</h3>
            <p className="text-muted-foreground mb-3">Drop off returns at any of our locations:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>ABC Shop Lagos - Victoria Island</li>
              <li>ABC Shop Abuja - Wuse 2</li>
              <li>ABC Shop Port Harcourt - GRA</li>
              <li>Or schedule a free pickup via your account</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-semibold mb-3">10. Contact Support</h3>
            <p className="text-muted-foreground">
              For assistance with returns, contact our customer support team via phone, email, or WhatsApp. We're here to help make your return process smooth and easy.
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
