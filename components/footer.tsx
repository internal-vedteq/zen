import Link from "next/link"
import { Instagram, Facebook, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <span className="font-serif text-xl font-bold text-foreground">Zen&Arina</span>
              <span className="text-sm text-muted-foreground ml-1">Cosmetics</span>
            </div>
            <p className="text-sm text-muted-foreground">Botanical Power for Serene Beauty</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link
                href="/haircare"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Haircare
              </Link>
              <Link
                href="/skincare"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Skincare
              </Link>
              <Link
                href="/store"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Store
              </Link>
            </div>
          </div>

          {/* About */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">About</h3>
            <div className="space-y-2">
              <Link
                href="/philosophy"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Our Philosophy
              </Link>
              <Link
                href="/science"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Our Science
              </Link>
              <Link
                href="/contact"
                className="block text-sm text-muted-foreground hover:text-secondary transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="font-medium text-foreground">Contact</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Ontario, Canada</p>
              <p>Nizwa, Oman</p>
              <p>hello@zenarina.com</p>
              <p>+1 (555) 123-4567</p>
            </div>
          </div>
        </div>

        {/* Social Media & Copyright */}
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center">
          <div className="flex space-x-4 mb-4 sm:mb-0">
            <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
              <Instagram className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
              <Facebook className="h-5 w-5" />
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
              <Twitter className="h-5 w-5" />
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">© 2024 Zen&Arina Cosmetics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
