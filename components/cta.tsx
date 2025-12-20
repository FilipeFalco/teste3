import { Button } from "@/components/ui/button"
import Image from "next/image"

export function CTA() {
  return (
    <section id="contact" className="relative px-4 py-20 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          
        </div>

        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Ready to Connect to the World?</h2>
        <p className="text-lg text-muted-foreground mb-10">
          Join thousands of users already experiencing global satellite connectivity. Order now and start exploring
          without limits.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Button className="flex-1 bg-primary hover:bg-primary/90 whitespace-nowrap px-8 text-base">Buy Now</Button>
          
        </div>

        <p className="text-sm text-muted-foreground mt-6">Fast shipping. 30-day money-back guarantee.</p>
      </div>
    </section>
  )
}
