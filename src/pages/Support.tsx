import { Header } from '@/components/Header';
import Footer from '@/components/Footer';
import { Phone, Mail, MessageCircle, Clock } from 'lucide-react';

export default function Support() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-12">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-6">Customer Support Guidelines</h1>
          
          <section className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">We're Here to Help!</h2>
            <p className="text-muted-foreground">
              At ABC Shop, customer satisfaction is our priority. Our support team is ready to assist you with any questions or concerns about your shopping experience.
            </p>
          </section>

          {/* Contact Methods */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Phone className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold">Phone Support</h3>
              </div>
              <p className="text-muted-foreground mb-2">+234 801 234 5678</p>
              <p className="text-sm text-muted-foreground">Monday - Saturday: 9AM - 6PM WAT</p>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold">Email Support</h3>
              </div>
              <p className="text-muted-foreground mb-2">support@abcshop.com</p>
              <p className="text-sm text-muted-foreground">Response within 24 hours</p>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <MessageCircle className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold">WhatsApp</h3>
              </div>
              <p className="text-muted-foreground mb-2">+234 801 234 5678</p>
              <p className="text-sm text-muted-foreground">Instant messaging support</p>
            </div>

            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <Clock className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-semibold">Live Chat</h3>
              </div>
              <p className="text-muted-foreground mb-2">Available on website</p>
              <p className="text-sm text-muted-foreground">Monday - Saturday: 9AM - 6PM WAT</p>
            </div>
          </div>

          <section className="mb-8">
            <h3 className="text-2xl font-semibold mb-4">How We Can Help</h3>
            <div className="space-y-4">
              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Order Tracking & Status</h4>
                <p className="text-muted-foreground text-sm">
                  Get real-time updates on your order status and delivery timeline.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Product Information</h4>
                <p className="text-muted-foreground text-sm">
                  Questions about products, specifications, or availability.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Returns & Refunds</h4>
                <p className="text-muted-foreground text-sm">
                  Assistance with return requests, refund status, and exchange processes.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Payment Issues</h4>
                <p className="text-muted-foreground text-sm">
                  Help with payment problems, failed transactions, or billing questions.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Account Management</h4>
                <p className="text-muted-foreground text-sm">
                  Support for account access, password resets, and profile updates.
                </p>
              </div>

              <div className="border-l-4 border-primary pl-4">
                <h4 className="font-semibold mb-2">Technical Support</h4>
                <p className="text-muted-foreground text-sm">
                  Help with website navigation, app issues, or technical difficulties.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-semibold mb-4">Response Times</h3>
            <div className="bg-muted/50 rounded-lg p-6">
              <ul className="space-y-3">
                <li className="flex justify-between">
                  <span className="font-medium">Phone & WhatsApp</span>
                  <span className="text-muted-foreground">Immediate</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Live Chat</span>
                  <span className="text-muted-foreground">Within 5 minutes</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Email</span>
                  <span className="text-muted-foreground">Within 24 hours</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Social Media</span>
                  <span className="text-muted-foreground">Within 2 hours</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-semibold mb-4">Before Contacting Support</h3>
            <p className="text-muted-foreground mb-4">
              To help us serve you better, please have the following information ready:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Your order number (if applicable)</li>
              <li>Account email address</li>
              <li>Detailed description of your issue</li>
              <li>Screenshots or photos (if relevant)</li>
              <li>Any error messages you've received</li>
            </ul>
          </section>

          <section className="mb-8">
            <h3 className="text-2xl font-semibold mb-4">Frequently Asked Questions</h3>
            <p className="text-muted-foreground mb-4">
              Before reaching out, check our FAQ section for quick answers to common questions about:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <p className="font-medium">• Shipping & Delivery</p>
              </div>
              <div className="border rounded-lg p-4">
                <p className="font-medium">• Payment Methods</p>
              </div>
              <div className="border rounded-lg p-4">
                <p className="font-medium">• Returns & Refunds</p>
              </div>
              <div className="border rounded-lg p-4">
                <p className="font-medium">• Account Issues</p>
              </div>
            </div>
          </section>

          <div className="bg-primary/10 rounded-lg p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">Need Immediate Help?</h3>
            <p className="text-muted-foreground mb-4">
              Our support team is standing by to assist you
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="tel:+2348012345678"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call Us Now
              </a>
              <a
                href="https://wa.me/2348012345678"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-6 py-2 rounded-lg hover:bg-secondary/80 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
