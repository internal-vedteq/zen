import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Minus, Heart, Share2, Star } from "lucide-react"

export default function DeepNourishShampooPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="aspect-square relative">
              <img
                src="/deep-nourish-shampoo-with-botanical-extracts-and-.jpg"
                alt="Deep Nourish Shampoo"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="font-serif text-3xl lg:text-4xl font-bold text-foreground">Deep Nourish Shampoo</h1>
              <p className="text-lg text-muted-foreground">Gentle cleansing with botanical strength</p>

              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">(127 reviews)</span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-bold text-foreground">$28.50</span>
                <span className="text-lg text-muted-foreground line-through">$38.00</span>
                <Badge variant="secondary">25% OFF</Badge>
              </div>

              <p className="text-muted-foreground">
                Infused with argan oil and rosemary extract, this gentle shampoo cleanses without stripping natural
                oils. Perfect for daily use on all hair types, especially dry or damaged hair.
              </p>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium">Quantity:</span>
                <div className="flex items-center border rounded-md">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="px-3 py-1 text-sm">1</span>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button className="flex-1">
                  <Plus className="h-4 w-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Key Benefits */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-medium text-foreground mb-4">Key Benefits</h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Gentle cleansing without sulfates</li>
                  <li>• Nourishes with argan oil and rosemary</li>
                  <li>• Safe for color-treated hair</li>
                  <li>• Suitable for sensitive scalp</li>
                  <li>• Preservative-free formula</li>
                </ul>
              </CardContent>
            </Card>

            {/* Ingredients */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-medium text-foreground mb-4">Key Ingredients</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-foreground">Argan Oil:</span>
                    <span className="text-muted-foreground ml-2">Rich in vitamin E, repairs and strengthens hair</span>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Rosemary Extract:</span>
                    <span className="text-muted-foreground ml-2">Stimulates circulation, promotes healthy growth</span>
                  </div>
                  <div>
                    <span className="font-medium text-foreground">Aloe Vera:</span>
                    <span className="text-muted-foreground ml-2">Soothes scalp, provides natural moisture</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
