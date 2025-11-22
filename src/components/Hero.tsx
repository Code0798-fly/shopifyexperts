import { ArrowRight, Star } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#004c3f] to-[#002d25] text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#96bf48] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#96bf48] rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full">
              <Star className="w-4 h-4 text-[#96bf48]" fill="#96bf48" />
              <span className="text-sm">Trusted by 500+ Shopify Store Owners</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl leading-tight">
              Transform Your <span className="text-[#96bf48]">Shopify Store</span> Into a Revenue Machine
            </h1>
            
            <p className="text-xl text-gray-300">
              Expert Shopify development services to build, customize, and scale your eCommerce business. From custom themes to complex integrations, we deliver solutions that drive results.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={scrollToContact}
                size="lg"
                className="bg-[#96bf48] hover:bg-[#5e8e3e] text-white px-8"
              >
                Start Your Project <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                onClick={() => {
                  const element = document.getElementById('portfolio');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white/10"
              >
                View Our Work
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              <div>
                <div className="text-3xl text-[#96bf48]">500+</div>
                <div className="text-sm text-gray-300">Projects Completed</div>
              </div>
              <div>
                <div className="text-3xl text-[#96bf48]">98%</div>
                <div className="text-sm text-gray-300">Client Satisfaction</div>
              </div>
              <div>
                <div className="text-3xl text-[#96bf48]">24/7</div>
                <div className="text-sm text-gray-300">Support Available</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
              <div className="space-y-4">
                <div className="h-12 bg-white/20 rounded animate-pulse"></div>
                <div className="h-64 bg-white/20 rounded animate-pulse"></div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="h-20 bg-white/20 rounded animate-pulse"></div>
                  <div className="h-20 bg-white/20 rounded animate-pulse"></div>
                  <div className="h-20 bg-white/20 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
            {/* Floating badges */}
            <div className="absolute -top-6 -right-6 bg-[#96bf48] px-6 py-3 rounded-full shadow-lg">
              <span className="text-sm">Shopify Partner</span>
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white text-[#004c3f] px-6 py-3 rounded-full shadow-lg">
              <span className="text-sm">Certified Experts</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
