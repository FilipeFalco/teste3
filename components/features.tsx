import { Zap, Shield, RotateCw, Wifi } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "High-speed satellite connection with minimal latency for real-time communication.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Military-grade encryption keeps your data secure no matter where you are.",
  },
  {
    icon: RotateCw,
    title: "Always Connected",
    description: "Automatic failover ensures uninterrupted connectivity across continents.",
  },
  {
    icon: Wifi,
    title: "Easy Setup",
    description: "Plug and play installation. Connected in under 2 minutes with our smart app.",
  },
]

export function Features() {
  return (
    <section id="features" className="px-4 py-20 sm:px-6 lg:px-8 bg-card/30">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Features Built for Performance</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for seamless global connectivity in a device you can hold in your hand.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="rounded-2xl border border-primary/20 bg-background/50 backdrop-blur p-6 hover:border-primary/40 transition-colors"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
