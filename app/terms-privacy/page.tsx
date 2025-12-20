import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TermsPrivacy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            ← Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-8">Terms of Use & Privacy Policy</h1>

        <div className="prose prose-invert max-w-none space-y-8 text-muted-foreground">
          {/* Terms of Use */}
          <section>
            <h2 className="text-3xl font-semibold text-foreground mb-4">Terms of Use</h2>
            <p className="text-sm italic mb-6">Effective Date: December 01, 2025</p>
            <p className="mb-6">
              By accessing this website, you agree to the terms and conditions outlined below. If you do not agree, you
              should discontinue using the website.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">1. Acceptance of Terms</h3>
                <p>
                  Your use of our website and services constitutes acceptance of these Terms of Use and our Privacy
                  Policy.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">2. User Responsibilities</h3>
                <p>You agree not to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Engage in fraudulent activities</li>
                  <li>Attempt to access unauthorized areas of the website</li>
                  <li>Upload malicious code, perform attacks, or disrupt server operations</li>
                  <li>Misuse any content, intellectual property, or website resources</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">3. Intellectual Property Rights</h3>
                <p>
                  All content on this site—including text, images, logos, graphics, and software—is the exclusive
                  property of the company and is protected under U.S. copyright, trademark, and intellectual property
                  laws. Unauthorized use is strictly prohibited.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">4. Product Availability & Accuracy</h3>
                <p>
                  We strive to maintain accurate product descriptions and stock information. However, we reserve the
                  right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Modify or discontinue products</li>
                  <li>Correct typographical or pricing errors</li>
                  <li>Update product specifications without prior notice</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">5. Limitation of Liability</h3>
                <p>We are not liable for:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Delays caused by carriers or customs</li>
                  <li>Losses resulting from misuse of products</li>
                  <li>Indirect, incidental, or consequential damages arising from website or product use</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">6. Governing Law</h3>
                <p>
                  These Terms are governed by the laws of the United States, and any disputes shall be resolved in the
                  appropriate court within the applicable jurisdiction.
                </p>
              </div>
            </div>
          </section>

          {/* Privacy Policy */}
          <section className="border-t border-border pt-8">
            <h2 className="text-3xl font-semibold text-foreground mb-4">Privacy Policy</h2>
            <p className="text-sm italic mb-6">Effective Date: December 01, 2025</p>
            <p className="mb-6">
              We respect your privacy and are committed to protecting your personal data. This policy explains how your
              information is collected, used, and safeguarded.
            </p>

            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">1. Information We Collect</h3>
                <p>We may collect:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Name and contact information</li>
                  <li>Shipping and billing addresses</li>
                  <li>Payment information (securely processed via third-party providers)</li>
                  <li>Device and browser data</li>
                  <li>IP address and geolocation</li>
                  <li>Website usage and analytics</li>
                  <li>Customer support communications</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">2. How We Use Your Information</h3>
                <p>We use your data to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Process orders and payments</li>
                  <li>Improve website functionality</li>
                  <li>Provide customer support</li>
                  <li>Send order updates</li>
                  <li>Prevent fraud and enhance security</li>
                  <li>Conduct analytics and improve user experience</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">3. Data Sharing</h3>
                <p>Your information may be shared with:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Shipping carriers (UPS, DHL, FedEx)</li>
                  <li>Payment processors</li>
                  <li>Fraud prevention platforms</li>
                  <li>Customer support partners</li>
                </ul>
                <p className="mt-2">We do not sell personal information to third parties.</p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">4. Data Security</h3>
                <p>
                  We implement administrative, technical, and physical safeguards to protect your data, including
                  encryption and secure servers.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">5. Cookies & Tracking Technologies</h3>
                <p>We use cookies to:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Improve website performance</li>
                  <li>Personalize user experience</li>
                  <li>Enable cart functionality</li>
                  <li>Analyze traffic</li>
                </ul>
                <p className="mt-2">
                  You may disable cookies in your browser settings, but some features may not function properly.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">6. User Rights</h3>
                <p>You may:</p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                  <li>Request access to your personal data</li>
                  <li>Request correction or deletion</li>
                  <li>Opt out of marketing emails</li>
                  <li>Request information about data collection practices</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-3">7. Changes to This Policy</h3>
                <p>We may update this Privacy Policy at any time. Changes take effect immediately when posted.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
