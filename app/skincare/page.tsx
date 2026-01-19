import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Heart, Droplets, Shield, Plus, Eye } from "lucide-react"

export default function SkincarePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Tonic & Sleek Body Care
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Gentle cleansing and deep moisturizing for soft, healthy skin every day. Our botanical formulations are
              specially crafted for sensitive skin, providing nourishment without irritation.
            </p>
          </div>
        </div>
      </section>

      {/* Product Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Moisturising Body Wash */}
            <Card className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src="/moisturising-body-wash-with-natural-botanical-ext.jpg"
                  alt="Moisturising Body Wash"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Moisturising Body Wash</h3>
                  <p className="text-sm text-muted-foreground">Gentle cleansing with hydrating botanicals</p>
                </div>
                <p className="text-muted-foreground">
                  Enriched with aloe vera and chamomile to cleanse while maintaining skin's natural moisture barrier
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$24.75</span>
                  <span className="text-sm text-muted-foreground line-through">$33.00</span>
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

            {/* Body Oil Balm */}
            <Card className="overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src="/body-oil-balm-with-natural-botanical-oils-and-ex.jpg"
                  alt="Body Oil Balm"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-xl font-semibold text-foreground">Body Oil Balm</h3>
                  <p className="text-sm text-muted-foreground">Deep moisturizing with botanical oils</p>
                </div>
                <p className="text-muted-foreground">
                  Luxurious blend of jojoba and sweet almond oils for long-lasting hydration and silky smooth skin
                </p>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$36.75</span>
                  <span className="text-sm text-muted-foreground line-through">$49.00</span>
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

      {/* Gentle on Sensitive Skin */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Gentle on Sensitive Skin</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our formulations are specifically designed for sensitive skin, tested and approved by dermatologists
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-medium text-foreground">Hypoallergenic</h3>
              <p className="text-sm text-muted-foreground">
                Formulated to minimize allergic reactions and skin irritation
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <Droplets className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-medium text-foreground">pH Balanced</h3>
              <p className="text-sm text-muted-foreground">
                Maintains your skin's natural pH for optimal health and comfort
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                <Shield className="h-6 w-6 text-secondary" />
              </div>
              <h3 className="font-medium text-foreground">Dermatologist Tested</h3>
              <p className="text-sm text-muted-foreground">
                Clinically tested and approved for sensitive and reactive skin types
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
