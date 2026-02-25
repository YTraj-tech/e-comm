import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Mail,
  Phone,
  MapPin,
  CreditCard,
  Truck,
  Shield,
  RefreshCw
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-background border-t">
      {/* Newsletter Section */}
      <div className="bg-primary/5 border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-foreground">Subscribe to our newsletter</h3>
              <p className="text-muted-foreground mt-2">
                Get the latest updates on new products and upcoming sales
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Input
                type="email"
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button className="bg-primary hover:bg-primary/90">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Company Info */}
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">ShopEase</h2>
            <p className="text-muted-foreground mb-4">
              Your one-stop shop for everything you need. Quality products, best prices, and fast delivery.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary">
                <Youtube className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="/faq" className="text-muted-foreground hover:text-primary transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="/blog" className="text-muted-foreground hover:text-primary transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/stores" className="text-muted-foreground hover:text-primary transition-colors">
                  Our Stores
                </a>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <a href="/shipping" className="text-muted-foreground hover:text-primary transition-colors">
                  Shipping Policy
                </a>
              </li>
              <li>
                <a href="/returns" className="text-muted-foreground hover:text-primary transition-colors">
                  Returns & Exchanges
                </a>
              </li>
              <li>
                <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/support" className="text-muted-foreground hover:text-primary transition-colors">
                  Support Center
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span className="text-muted-foreground">
                  123 Commerce Street, New York, NY 10001
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a href="tel:+1234567890" className="text-muted-foreground hover:text-primary transition-colors">
                  +1 (234) 567-890
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <a href="mailto:support@shopease.com" className="text-muted-foreground hover:text-primary transition-colors">
                  support@shopease.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-8 mt-8 border-t">
          <div className="text-center">
            <Truck className="h-8 w-8 text-primary mx-auto mb-2" />
            <h4 className="font-semibold">Free Shipping</h4>
            <p className="text-sm text-muted-foreground">On orders over $50</p>
          </div>
          <div className="text-center">
            <CreditCard className="h-8 w-8 text-primary mx-auto mb-2" />
            <h4 className="font-semibold">Secure Payment</h4>
            <p className="text-sm text-muted-foreground">100% secure transactions</p>
          </div>
          <div className="text-center">
            <RefreshCw className="h-8 w-8 text-primary mx-auto mb-2" />
            <h4 className="font-semibold">Easy Returns</h4>
            <p className="text-sm text-muted-foreground">30-day return policy</p>
          </div>
          <div className="text-center">
            <Shield className="h-8 w-8 text-primary mx-auto mb-2" />
            <h4 className="font-semibold">Quality Guarantee</h4>
            <p className="text-sm text-muted-foreground">Premium products</p>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="border-t pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Payment Icons */}
            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">We Accept:</span>
              <div className="flex space-x-2">
                <div className="bg-muted px-3 py-1 rounded text-sm font-medium">Visa</div>
                <div className="bg-muted px-3 py-1 rounded text-sm font-medium">MC</div>
                <div className="bg-muted px-3 py-1 rounded text-sm font-medium">Amex</div>
                <div className="bg-muted px-3 py-1 rounded text-sm font-medium">PayPal</div>
              </div>
            </div>

            {/* Copyright */}
            <p className="text-sm text-muted-foreground">
              © {currentYear} ShopEase. All rights reserved.
            </p>

            {/* Language/Currency Selector (optional) */}
            <div className="flex items-center space-x-2">
              <select className="bg-background border rounded-md px-2 py-1 text-sm">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
              <select className="bg-background border rounded-md px-2 py-1 text-sm">
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;