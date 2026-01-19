import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Microscope, Leaf, FlaskConical, Award } from "lucide-react"

export default function OurSciencePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <h1 className="font-serif text-4xl lg:text-5xl font-bold text-foreground text-balance">Our Science</h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Where botanical wisdom meets cutting-edge research. We combine traditional plant knowledge with modern
              scientific methods to create formulations that are both effective and gentle on your skin.
            </p>
          </div>
        </div>
      </section>

      {/* Research Approach */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-bold text-foreground">Research-Driven Formulations</h2>
              <p className="text-muted-foreground">
                Our laboratory combines traditional botanical knowledge with modern analytical techniques. Each
                ingredient is carefully selected based on peer-reviewed research and tested for efficacy, safety, and
                compatibility with sensitive skin.
              </p>
              <p className="text-muted-foreground">
                We work with leading dermatologists and botanical researchers to ensure our formulations deliver
                measurable results while maintaining the highest safety standards.
              </p>
            </div>
            <div className="aspect-square relative">
              <img
                src="/modern-laboratory-with-botanical-extracts-and-scie.jpg"
                alt="Research Laboratory"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Principles */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Our Scientific Principles</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Four core principles guide every formulation we create
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Microscope className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Evidence-Based</h3>
                <p className="text-sm text-muted-foreground">
                  Every ingredient is backed by scientific research and clinical studies
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Leaf className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Botanical Focus</h3>
                <p className="text-sm text-muted-foreground">
                  Harnessing the power of plants through advanced extraction methods
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <FlaskConical className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Clean Chemistry</h3>
                <p className="text-sm text-muted-foreground">
                  Minimal, effective formulations without unnecessary additives
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-6 space-y-4">
                <div className="w-12 h-12 mx-auto bg-secondary/10 rounded-full flex items-center justify-center">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-medium text-foreground">Safety First</h3>
                <p className="text-sm text-muted-foreground">
                  Rigorous testing ensures compatibility with sensitive skin
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Active Ingredients */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-12">
            <h2 className="font-serif text-3xl font-bold text-foreground">Key Active Ingredients</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Scientifically proven botanicals that deliver real results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Argan Oil</h3>
                <p className="text-sm text-muted-foreground">
                  Rich in vitamin E and essential fatty acids, clinically proven to improve hair elasticity and reduce
                  breakage by up to 40%.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Rosemary Extract</h3>
                <p className="text-sm text-muted-foreground">
                  Studies show rosemary extract can be as effective as minoxidil for promoting hair growth, with fewer
                  side effects.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Aloe Vera</h3>
                <p className="text-sm text-muted-foreground">
                  Contains over 75 active compounds including vitamins, minerals, and amino acids that soothe and
                  hydrate sensitive skin.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Chamomile</h3>
                <p className="text-sm text-muted-foreground">
                  Anti-inflammatory properties reduce skin irritation and redness, making it ideal for sensitive and
                  reactive skin types.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Jojoba Oil</h3>
                <p className="text-sm text-muted-foreground">
                  Technically a wax ester, jojoba closely mimics human sebum and provides long-lasting moisture without
                  clogging pores.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 space-y-4">
                <h3 className="font-serif text-lg font-semibold text-foreground">Peppermint Oil</h3>
                <p className="text-sm text-muted-foreground">
                  Increases blood circulation to the scalp, promoting hair growth and providing a refreshing,
                  invigorating sensation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
