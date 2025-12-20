import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Shipping() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            ← Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-8">Shipping Information</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm text-muted-foreground mb-8">
            <strong>Effective Date:</strong> December 01, 2025
            <br />
            <strong>Shipping Region:</strong> United States (with international fulfillment depending on stock
            availability)
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Order Processing Time</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                All orders are processed within <strong>3–7 business days</strong> after payment confirmation.
              </li>
              <li>Processing time does not include weekends or holidays.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Shipping Methods Offered</h2>
            <p>We offer secure and trackable shipping options through trusted international carriers:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>
                <strong>UPS Secure Shipping</strong>
              </li>
              <li>
                <strong>DHL Express Shipping</strong>
              </li>
              <li>
                <strong>FedEx Express</strong>
              </li>
            </ul>
            <p className="mt-4">The customer selects the preferred shipping method during checkout.</p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Estimated Delivery Time</h2>
            <p>After processing, delivery typically occurs within:</p>
            <p className="text-xl font-semibold text-primary mt-2">📦 15 to 30 days</p>
            <p className="mt-4">Delivery times may vary depending on:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>Customer location</li>
              <li>Carrier logistics</li>
              <li>U.S. Customs processing time</li>
              <li>Inventory availability</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Shipping Costs</h2>
            <p>Shipping fees are calculated automatically at checkout based on:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Destination</li>
              <li>Selected carrier</li>
              <li>Package weight and size</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. Tracking Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Once your order is shipped, a tracking number will be sent to your email.</li>
              <li>
                Tracking updates may take up to <strong>48 hours</strong> to appear in the carrier system.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">6. Potential Delays</h2>
            <p className="mb-4">While we strive to meet all estimated delivery timelines, delays may occur due to:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>High global demand</li>
              <li>International supply chain disruptions</li>
              <li>Temporary inventory shortages, requiring shipment from another country</li>
              <li>Customs inspections</li>
              <li>Extreme weather or carrier-related operational delays</li>
              <li>Peak seasons (Black Friday, holidays, etc.)</li>
            </ul>
            <p className="mt-4 italic">
              We appreciate your patience and will assist in tracking your order whenever needed.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
