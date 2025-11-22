import { ArrowRight, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';

export function CTASection() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl lg:text-5xl mb-6">
          Ready to Transform Your Shopify Store?
        </h2>
        <p className="text-xl mb-8 text-white/90">
          Join hundreds of successful businesses who trust us with their Shopify development
        </p>

        <div className="flex flex-wrap justify-center gap-6 mb-10">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>Free Consultation</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>No Obligation Quote</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            <span>Fast Turnaround</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Button
            onClick={scrollToContact}
            size="lg"
            className="bg-white text-[#004c3f] hover:bg-gray-100 px-8"
          >
            Get Started Now <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button
            onClick={() => {
              const element = document.getElementById('portfolio');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-white/10 px-8"
          >
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
