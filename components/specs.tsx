import Image from "next/image"
import Link from "next/link"

const specs = [
  {
    label: "Coverage",
    value: "99.9% Global",
  },
  {
    label: "Size",
    value: "150mm x 120mm x 25mm",
  },
  {
    label: "Weight",
    value: "280g",
  },
  {
    label: "Setup Time",
    value: "<2 minutes",
  },
  {
    label: "Latency",
    value: "30-50ms",
  },
  {
    label: "Data Speed",
    value: "Up to 50 Mbps",
  },
  {
    label: "Battery",
    value: "48h standalone",
  },
  {
    label: "Encryption",
    value: "Military Grade",
  },
]

export function Specs() {
  return (
    <section id="purchase" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col items-center justify-center">
        <div className="mb-12 flex justify-center">
          <Image
            src="/connectivity-world.jpg"
            alt="Global connectivity network around the world"
            width={400}
            height={300}
            className="rounded-lg shadow-lg shadow-primary/30"
          />
        </div>
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-8 text-center text-balance">
          {"Ready to connect to the world?"}
        </h2>
        <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl text-balance">
          {"Get your SkyConnect Mini now and enjoy global connectivity anywhere."}
        </p>
        <div className="mb-6 text-center">
          <p className="text-5xl font-bold text-primary">$399.99</p>
        </div>
        <Link href="https://secure.starnetx.pro/r/7B4t4a619Nq07516" className="inline-block cursor-pointer">
          <button className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-xl hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 leading-7 text-4xl">
            Buy Now
          </button>
        </Link>
      </div>
    </section>
  )
}
