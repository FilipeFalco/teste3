import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute -right-40 -bottom-40 h-96 w-96 rounded-full bg-accent/20 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left content */}
          <div className="flex flex-col justify-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 w-fit border border-primary/20">
              <span className="h-2 w-2 rounded-full bg-primary"></span>
              <span className="text-sm font-medium text-primary">Next Generation Connectivity</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
              Connect Anywhere,{" "}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Anytime</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-xl">
              SkyConnect Mini brings satellite connectivity to your fingertips. Compact, powerful, and ready for any
              adventure.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="https://secure.starnetx.pro/r/7B4t4a619Nq07516">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 cursor-pointer">
                  Buy Now
                </Button>
              </Link>
              <Link href="#learn">
                
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-8">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-foreground">99.9%</p>
                <p className="text-sm text-muted-foreground">Global Coverage</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-foreground">Ultra-Compact</p>
                <p className="text-sm text-muted-foreground">Pocket Sized</p>
              </div>
            </div>
          </div>

          {/* Right product image */}
          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/20 to-accent/20 blur-2xl"></div>
              <div className="relative rounded-3xl border border-primary/30 bg-card p-8 backdrop-blur">
                <img
                  src="/satellite-antenna-mini-compact-futuristic.jpg"
                  alt="SkyConnect Mini Satellite Antenna"
                  className="w-full rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
