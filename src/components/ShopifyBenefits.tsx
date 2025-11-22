import { Globe, CreditCard, Smartphone, TrendingUp, Lock, Zap } from 'lucide-react';

const benefits = [
  {
    icon: Globe,
    title: 'Global Reach',
    description: 'Sell to customers worldwide with multi-currency and multi-language support.'
  },
  {
    icon: CreditCard,
    title: 'Easy Payments',
    description: 'Accept 100+ payment methods with Shopify Payments and third-party gateways.'
  },
  {
    icon: Smartphone,
    title: 'Mobile-First',
    description: 'Over 70% of shoppers browse on mobile. Shopify is optimized for mobile commerce.'
  },
  {
    icon: TrendingUp,
    title: 'Scale Effortlessly',
    description: 'From startup to enterprise, Shopify grows with your business needs.'
  },
  {
    icon: Lock,
    title: 'Secure & Reliable',
    description: 'Level 1 PCI DSS compliant with 99.99% uptime and enterprise-grade security.'
  },
  {
    icon: Zap,
    title: 'Fast & Optimized',
    description: 'Lightning-fast loading speeds with built-in CDN and performance optimization.'
  }
];

export function ShopifyBenefits() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Why Shopify is the Best Platform
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built for commerce from the ground up, Shopify powers over 2 million businesses worldwide
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div key={index} className="bg-white rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl text-[#004c3f] mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
