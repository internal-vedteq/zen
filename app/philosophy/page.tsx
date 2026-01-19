import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, Sprout, Globe, Users } from "lucide-react"

export default function PhilosophyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground text-balance">Our Philosophy</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Beauty should be a source of serenity, not stress. We believe in creating products that honor both your
              skin and the planet, using only what nature provides and science validates.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">What We Stand For</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our values guide every decision we make, from ingredient sourcing to packaging design
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">Gentle by Design</h3>
                <p className="text-muted-foreground">
                  We formulate for the most sensitive skin first. If it's gentle enough for reactive skin, it's perfect
                  for everyone. No compromises, no harsh ingredients, just pure botanical care.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Sprout className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">Nature's Wisdom</h3>
                <p className="text-muted-foreground">
                  Plants have been healing and nourishing skin for millennia. We honor this wisdom by using traditional
                  botanical knowledge enhanced with modern extraction techniques.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Globe className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">Earth Conscious</h3>
                <p className="text-muted-foreground">
                  Sustainable sourcing, minimal packaging, and biodegradable formulations. We believe caring for your
                  skin shouldn't come at the expense of our planet.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8 space-y-4">
                <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-foreground">Inclusive Beauty</h3>
                <p className="text-muted-foreground">
                  Beauty is diverse and personal. Our products work for all skin types, tones, and textures because
                  everyone deserves to feel confident in their skin.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold text-foreground">Born from Personal Need</h2>
              <p className="text-muted-foreground">
                Zen&Arina was founded by two friends who struggled with sensitive skin and couldn't find products that
                were both effective and gentle. Frustrated by harsh chemicals and empty promises, they decided to create
                their own solution.
              </p>
              <p className="text-muted-foreground">
                What started as a kitchen experiment with botanical oils and extracts has grown into a science-backed
                brand that puts skin health first. Every product is tested on our own sensitive skin before it reaches
                yours.
              </p>
              <p className="text-muted-foreground">
                Today, we're proud to offer formulations that deliver real results without compromise, proving that
                effective skincare doesn't have to be harsh.
              </p>
            </div>
            <div className="aspect-square relative">
              <img
                src="/two-women-founders-working-with-botanical-ingredie.jpg"
                alt="Zen&Arina Founders"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Our Commitments</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Promises we make to you and our planet</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Cruelty-Free Always</h3>
              <p className="text-sm text-muted-foreground">Never tested on animals, certified by Leaping Bunny</p>
            </div>

            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Preservative-Free</h3>
              <p className="text-sm text-muted-foreground">Fresh formulations without synthetic preservatives</p>
            </div>

            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Sustainable Sourcing</h3>
              <p className="text-sm text-muted-foreground">Ethically sourced ingredients from trusted suppliers</p>
            </div>

            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Minimal Packaging</h3>
              <p className="text-sm text-muted-foreground">Recyclable materials with reduced environmental impact</p>
            </div>

            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Transparent Ingredients</h3>
              <p className="text-sm text-muted-foreground">Full ingredient lists with no hidden additives</p>
            </div>

            <div className="text-center space-y-4">
              <h3 className="font-medium text-foreground">Small Batch Quality</h3>
              <p className="text-sm text-muted-foreground">Handcrafted in small batches for maximum freshness</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
