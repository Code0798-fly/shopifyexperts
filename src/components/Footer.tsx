import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#004c3f] text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">S</span>
              </div>
              <span className="text-2xl">ShopifyExperts</span>
            </div>
            <p className="text-gray-300 mb-6">
              Your trusted partner for professional Shopify development services. We build, customize, and scale eCommerce stores that drive results.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#96bf48] transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#96bf48] transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#96bf48] transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#96bf48] transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#96bf48] transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  Our Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('portfolio')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('pricing')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  Pricing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('process')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  Our Process
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('blog')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-300 hover:text-[#96bf48] transition-colors">
                  About Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl mb-6">Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-300">Custom Theme Development</li>
              <li className="text-gray-300">Theme Customization</li>
              <li className="text-gray-300">Store Setup & Migration</li>
              <li className="text-gray-300">App Development</li>
              <li className="text-gray-300">Third-Party Integrations</li>
              <li className="text-gray-300">Maintenance & Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#96bf48] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-gray-300">info@shopifyexperts.com</div>
                  <div className="text-gray-300">support@shopifyexperts.com</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#96bf48] flex-shrink-0 mt-1" />
                <div>
                  <div className="text-gray-300">+1 (555) 123-4567</div>
                  <div className="text-sm text-gray-400">Mon-Fri: 9AM - 6PM EST</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#96bf48] flex-shrink-0 mt-1" />
                <div className="text-gray-300">
                  123 Commerce Street<br />
                  New York, NY 10001
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-300 text-sm">
              © 2024 ShopifyExperts. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-300 hover:text-[#96bf48] transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-300 hover:text-[#96bf48] transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-gray-300 hover:text-[#96bf48] transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
