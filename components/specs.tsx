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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-8">
          {/* Single Unit - $29 */}
          <div className="flex flex-col items-center p-6 bg-card border-2 border-border rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/6-JhwbjwxIAYjCyKXqp4ARA75W2h8leG.png" alt="SkyConnect Mini - Single Unit" width={300} height={300} className="mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2">Single Unit</h3>
            <p className="text-4xl font-bold text-primary mb-6">$29</p>
            <Link href="https://pay.skyxnet.pro/checkout/cde6f1b9?model=modern" className="w-full">
              <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                Buy Now
              </button>
            </Link>
          </div>

          {/* Double Units - $49 */}
          <div className="flex flex-col items-center p-6 bg-card border-2 border-primary rounded-xl shadow-lg shadow-primary/30 transform scale-105">
            <div className="bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold mb-4">
              POPULAR
            </div>
            <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/7-eanZ8vBxXdFn9k9JfiCjDUmNyeDPKt.png" alt="SkyConnect Mini - 2 Units" width={300} height={300} className="mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2">2 Units</h3>
            <p className="text-4xl font-bold text-primary mb-6">$49</p>
            <Link href="https://pay.skyxnet.pro/checkout/5a603f56?model=modern" className="w-full">
              <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                Buy Now
              </button>
            </Link>
          </div>

          {/* Triple Units - $99 */}
          <div className="flex flex-col items-center p-6 bg-card border-2 border-border rounded-xl hover:border-primary transition-all duration-300 hover:shadow-lg hover:shadow-primary/20">
            <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8-qXQm2E8jsBPr4bjnvqlP2eI0WCSsqI.png" alt="SkyConnect Mini - 3 Units" width={300} height={300} className="mb-6" />
            <h3 className="text-2xl font-bold text-foreground mb-2">3 Units</h3>
            <p className="text-4xl font-bold text-primary mb-6">$99</p>
            <Link href="https://pay.skyxnet.pro/checkout/1c8ac1b3?model=modern" className="w-full">
              <button className="w-full px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 hover:scale-105 cursor-pointer">
                Buy Now
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
