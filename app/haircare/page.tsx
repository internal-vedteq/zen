import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Eye } from "lucide-react"

export default function HaircarePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Growth & Sleek Haircare
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Nourish your hair with botanical actives that promote healthy growth, restore natural shine, and protect
              against environmental damage. Our preservative-free formulations are gentle enough for daily use.
            </p>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Deep Nourish Shampoo */}
            <Card className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src="/deep-nourish-shampoo-with-botanical-extracts-and-.jpg"
                  alt="Deep Nourish Shampoo"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Deep Nourish Shampoo</h3>
                  <p className="text-sm text-muted-foreground">Gentle cleansing with botanical strength</p>
                </div>
                <p className="text-muted-foreground">
                  Infused with argan oil and rosemary extract to cleanse without stripping natural oils
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$28.50</span>
                  <span className="text-sm text-muted-foreground line-through">$38.00</span>
                  <Badge variant="secondary" className="text-xs">
                    25% OFF
                  </Badge>
                </div>
                <div className="flex space-x-3">
                  <Button className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hair Growth Balm */}
            <Card className="overflow-hidden">
              <div className="aspect-square relative">
                <Badge className="absolute top-4 left-4 z-10 bg-secondary text-secondary-foreground">Best Seller</Badge>
                <img
                  src="/hair-growth-balm-with-natural-oils-and-botanical-.jpg"
                  alt="Hair Growth Balm"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Hair Growth Balm</h3>
                  <p className="text-sm text-muted-foreground">Intensive treatment for stronger, healthier hair</p>
                </div>
                <p className="text-muted-foreground">
                  Rich blend of castor oil and peppermint to stimulate scalp circulation and promote growth
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$42.75</span>
                  <span className="text-sm text-muted-foreground line-through">$57.00</span>
                  <Badge variant="secondary" className="text-xs">
                    25% OFF
                  </Badge>
                </div>
                <div className="flex space-x-3">
                  <Button className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon">
                    <Eye className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How to Use Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">How to Use</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Get the most from your haircare routine with these simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-secondary">1</span>
              </div>
              <h3 className="font-medium text-foreground">Cleanse</h3>
              <p className="text-sm text-muted-foreground">
                Apply Deep Nourish Shampoo to wet hair, massage gently, and rinse thoroughly
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-secondary">2</span>
              </div>
              <h3 className="font-medium text-foreground">Treat</h3>
              <p className="text-sm text-muted-foreground">
                Apply Hair Growth Balm to damp hair, focusing on scalp and roots
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-lg font-semibold text-secondary">3</span>
              </div>
              <h3 className="font-medium text-foreground">Style</h3>
              <p className="text-sm text-muted-foreground">
                Leave balm in for 20 minutes or overnight for intensive treatment
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
