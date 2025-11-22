import { Check, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const plans = [
  {
    name: 'Starter',
    price: '$2,999',
    description: 'Perfect for small businesses getting started on Shopify',
    popular: false,
    features: [
      'Custom theme installation',
      'Basic customization (up to 5 pages)',
      'Mobile responsive design',
      'SEO optimization',
      'Payment gateway setup',
      'Product upload (up to 50 products)',
      '1 month support',
      'Basic training session'
    ]
  },
  {
    name: 'Professional',
    price: '$7,999',
    description: 'Ideal for growing businesses needing advanced features',
    popular: true,
    features: [
      'Custom theme development',
      'Advanced customization (unlimited pages)',
      'Custom app integration (up to 3 apps)',
      'Advanced SEO & performance optimization',
      'Third-party integrations',
      'Product upload (up to 200 products)',
      '3 months support',
      'Comprehensive training',
      'Speed optimization',
      'Custom features development'
    ]
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Complete solution for large-scale operations',
    popular: false,
    features: [
      'Everything in Professional',
      'Shopify Plus development',
      'Headless commerce (Hydrogen)',
      'Custom app development',
      'Advanced API integrations',
      'Unlimited products',
      '12 months priority support',
      'Dedicated account manager',
      'Multi-store setup',
      'Custom workflows & automation',
      'Advanced analytics & reporting',
      'White-glove migration service'
    ]
  }
];

export function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Pricing</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Transparent Pricing Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the package that fits your business needs. All plans include our quality guarantee.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`relative ${
                plan.popular
                  ? 'border-[#96bf48] border-2 shadow-xl scale-105'
                  : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-[#96bf48] text-white px-6 py-2 rounded-full flex items-center gap-2">
                    <Star className="w-4 h-4" fill="white" />
                    <span className="text-sm">Most Popular</span>
                  </div>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-8">
                <CardTitle className="text-2xl text-[#004c3f] mb-2">{plan.name}</CardTitle>
                <CardDescription className="mb-6">{plan.description}</CardDescription>
                <div className="mb-2">
                  <span className="text-5xl text-[#004c3f]">{plan.price}</span>
                  {plan.price !== 'Custom' && <span className="text-gray-500 ml-2">one-time</span>}
                </div>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-[#96bf48] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={scrollToContact}
                  className={`w-full ${
                    plan.popular
                      ? 'bg-[#96bf48] hover:bg-[#5e8e3e]'
                      : 'bg-gray-900 hover:bg-gray-800'
                  } text-white`}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">
            Need a custom solution? <button onClick={scrollToContact} className="text-[#96bf48] hover:underline">Contact us</button> for a personalized quote.
          </p>
        </div>
      </div>
    </section>
  );
}
