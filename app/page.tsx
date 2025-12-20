import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Specs } from "@/components/specs"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
		{/* Não funciona */}
      <Header />
      <Hero />
      <Features />
      <Specs />
      <CTA />
      <Footer />
    </main>
  )
}
