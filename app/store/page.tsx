import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Eye, Filter } from "lucide-react"
import Link from "next/link"

export default function StorePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-3xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground text-balance">
              Botanical Beauty Store
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Discover our complete collection of gentle, effective skincare and haircare products crafted with
              botanical actives and scientific precision.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-8 border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                All Products
              </Button>
              <Button variant="ghost" size="sm">
                Haircare
              </Button>
              <Button variant="ghost" size="sm">
                Skincare
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">6 products</p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Deep Nourish Shampoo */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <img
                  src="/deep-nourish-shampoo-with-botanical-extracts-and-.jpg"
                  alt="Deep Nourish Shampoo"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Deep Nourish Shampoo</h3>
                  <p className="text-sm text-muted-foreground">Gentle cleansing with botanical strength</p>
                </div>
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
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/deep-nourish-shampoo">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Hair Growth Balm */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <Badge className="absolute top-4 left-4 z-10 bg-secondary text-secondary-foreground">Best Seller</Badge>
                <img
                  src="/hair-growth-balm-with-natural-oils-and-botanical-.jpg"
                  alt="Hair Growth Balm"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Hair Growth Balm</h3>
                  <p className="text-sm text-muted-foreground">Intensive treatment for stronger, healthier hair</p>
                </div>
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
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/hair-growth-balm">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Moisturising Body Wash */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <img
                  src="/moisturising-body-wash-with-natural-botanical-ext.jpg"
                  alt="Moisturising Body Wash"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Moisturising Body Wash</h3>
                  <p className="text-sm text-muted-foreground">Gentle cleansing with hydrating botanicals</p>
                </div>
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
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/moisturising-body-wash">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Body Oil Balm */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <img
                  src="/body-oil-balm-with-natural-botanical-oils-and-ex.jpg"
                  alt="Body Oil Balm"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Body Oil Balm</h3>
                  <p className="text-sm text-muted-foreground">Deep moisturizing with botanical oils</p>
                </div>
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
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/body-oil-balm">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Gentle Face Cleanser */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <img
                  src="/gentle-face-cleanser-with-botanical-extracts-and.jpg"
                  alt="Gentle Face Cleanser"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Gentle Face Cleanser</h3>
                  <p className="text-sm text-muted-foreground">Purifying cleanse for sensitive skin</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$32.25</span>
                  <span className="text-sm text-muted-foreground line-through">$43.00</span>
                  <Badge variant="secondary" className="text-xs">
                    25% OFF
                  </Badge>
                </div>
                <div className="flex space-x-3">
                  <Button className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/gentle-face-cleanser">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Nourishing Face Serum */}
            <Card className="overflow-hidden group">
              <div className="aspect-square relative">
                <Badge className="absolute top-4 left-4 z-10 bg-accent text-accent-foreground">New</Badge>
                <img
                  src="/nourishing-face-serum-with-botanical-actives-and.jpg"
                  alt="Nourishing Face Serum"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-foreground">Nourishing Face Serum</h3>
                  <p className="text-sm text-muted-foreground">Concentrated botanicals for radiant skin</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-semibold text-foreground">$48.75</span>
                  <span className="text-sm text-muted-foreground line-through">$65.00</span>
                  <Badge variant="secondary" className="text-xs">
                    25% OFF
                  </Badge>
                </div>
                <div className="flex space-x-3">
                  <Button className="flex-1">
                    <Plus className="h-4 w-4 mr-2" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" asChild>
                    <Link href="/store/nourishing-face-serum">
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
