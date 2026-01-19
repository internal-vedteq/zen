import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Leaf, Shield, Beaker, Heart } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="font-serif text-4xl lg:text-6xl font-bold text-foreground text-balance">
                  Botanical Power for Serene Beauty
                </h1>
                <p className="text-lg text-muted-foreground text-pretty max-w-md">
                  Discover nature's gentle strength with our preservative-free cosmetics, crafted for sensitive skin and
                  mindful living.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-secondary hover:bg-secondary/90">
                  <Link href="/haircare">Shop Haircare</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/science">Explore Our Science</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/serene-woman-with-natural-skincare-products-in-bot.jpg"
                alt="Natural skincare products with botanical elements"
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Natural Actives</h3>
                <p className="text-sm text-muted-foreground">
                  Botanical ingredients sourced responsibly for maximum efficacy
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Preservative-Free</h3>
                <p className="text-sm text-muted-foreground">No parabens, sulfates, or synthetic preservatives</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Sensitive-Skin Friendly</h3>
                <p className="text-sm text-muted-foreground">Gentle formulations tested for sensitive skin</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-none bg-transparent">
              <CardContent className="p-6 text-center space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Beaker className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Science-Backed</h3>
                <p className="text-sm text-muted-foreground">Clinical research meets botanical wisdom</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">Featured Collections</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our signature formulations designed to nourish and restore your natural beauty
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Growth & Sleek Collection */}
            <Card className="overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/natural-hair-care-products-with-botanical-ingredie.jpg"
                  alt="Growth & Sleek Hair Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Growth & Sleek</h3>
                  <p className="text-sm text-muted-foreground">Haircare Collection</p>
                </div>
                <p className="text-muted-foreground">
                  Nourish your hair with botanical actives that promote healthy growth and natural shine
                </p>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Deep Nourish Shampoo</p>
                    <p className="text-sm text-muted-foreground">Hair Growth Balm</p>
                  </div>
                  <Button asChild variant="outline">
                    <Link href="/haircare">Shop Collection</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Tonic & Sleek Collection */}
            <Card className="overflow-hidden">
              <div className="aspect-[4/3] relative">
                <img
                  src="/natural-body-care-products-with-botanical-oils-and.jpg"
                  alt="Tonic & Sleek Body Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Tonic & Sleek</h3>
                  <p className="text-sm text-muted-foreground">Body Collection</p>
                </div>
                <p className="text-muted-foreground">
                  Gentle cleansing and deep moisturizing for soft, healthy skin every day
                </p>
                <div className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Moisturising Body Wash</p>
                    <p className="text-sm text-muted-foreground">Body Oil Balm</p>
                  </div>
                  <Button asChild variant="outline">
                    <Link href="/skincare">Shop Collection</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">What Customers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "Finally found products that don't irritate my sensitive skin. The botanical ingredients are so gentle
                  yet effective."
                </p>
                <p className="text-sm font-medium text-foreground">— Sarah M.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "The Hair Growth Balm has transformed my hair. It's stronger, shinier, and grows faster than ever."
                </p>
                <p className="text-sm font-medium text-foreground">— Emma L.</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">
                  "Love that these products are preservative-free. My skin feels so much healthier and more balanced."
                </p>
                <p className="text-sm font-medium text-foreground">— Maya K.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Instagram/UGC Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Share Your Zen Moments</h2>
            <p className="text-muted-foreground">#ZenArinaBeauty</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-square relative overflow-hidden rounded-lg">
                <img
                  src={`/user-generated-content-skincare-routine-.jpg?height=200&width=200&query=user generated content skincare routine ${i + 1}`}
                  alt={`Customer photo ${i + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
