import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function RefundPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <Link href="/">
          <Button variant="ghost" className="mb-8">
            ← Back to Home
          </Button>
        </Link>

        <h1 className="text-4xl font-bold text-foreground mb-8">Refund Policy</h1>

        <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
          <p className="text-sm text-muted-foreground mb-4">Effective Date: December 01, 2025</p>

          <p>
            We want every customer to feel confident when purchasing from us. If your product does not meet
            expectations, you may request a refund under the terms below.
          </p>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">1. Eligibility for Refunds</h2>
            <p>You may request a refund within 7 days of receiving your order.</p>
            <p className="mt-2">To qualify for a refund, the item must be:</p>
            <ul className="list-disc pl-6 space-y-2 mt-2">
              <li>In unused and undamaged condition</li>
              <li>Free of signs of wear or misuse</li>
              <li>Returned with all original accessories, manuals, cables, and packaging</li>
              <li>Accompanied by proof of purchase</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">2. Refund Process</h2>
            <p>
              Once the returned item is received and inspected, we will notify you by email regarding the approval or
              denial of the refund.
            </p>
            <p className="mt-2">If approved, refunds will be issued to the original payment method only.</p>
            <p className="mt-2">
              Processing times depend on your bank or card issuer and may take 5–10 business days once initiated.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">3. Non-Refundable Items</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Items damaged by improper use</li>
              <li>Products returned without prior authorization</li>
              <li>Items missing essential components or packaging</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">4. Defective or Damaged Products</h2>
            <p>If you receive a defective or damaged product, contact our Support Team within 30 days of delivery.</p>
            <p className="mt-2">
              We may request photos, videos, or additional documentation to verify the issue before approving a refund
              or replacement.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
