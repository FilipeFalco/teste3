import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function ExchangesReturns() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            ← Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-8">Exchanges & Returns</h1>

        <p className="text-sm text-muted-foreground mb-8">Effective Date: December 01, 2025</p>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p>
            Our goal is to ensure you receive exactly what you ordered. If you need to exchange or return an item, the
            guidelines below apply.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Return & Exchange Window</h2>
            <p>
              Customers may request an exchange or return within <strong>7 days</strong> of receiving the product.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Conditions for Exchanges/Returns</h2>
            <p>Returned products must be:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Unused</li>
              <li>In original condition</li>
              <li>With full packaging and included components</li>
              <li>Shipped with the Return Authorization Number (RAN) provided by our team</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Exchanges for Defective Items</h2>
            <p>If the item has a verified manufacturing defect, we will replace it at no additional cost.</p>
            <p className="mt-4">
              Issues caused by misuse, unauthorized repairs, exposure to liquids, drops, or physical damage are not
              covered.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Return Shipping Costs</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Company responsibility:</strong> manufacturing defects or incorrect item shipped
              </li>
              <li>
                <strong>Customer responsibility:</strong> voluntary return, buyer's remorse, exchange for preference
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">5. How to Request a Return/Exchange</h2>
            <p>Contact our Support Team with:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Order number</li>
              <li>Full name</li>
              <li>Reason for return or exchange</li>
              <li>Photos/videos (if applicable)</li>
            </ul>
            <p className="mt-4">We will provide detailed instructions for completing the process.</p>
          </section>
        </div>
      </div>
    </div>
  )
}
