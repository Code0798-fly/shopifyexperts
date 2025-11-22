import { ShoppingBag, Shirt, Home, Utensils, Smartphone, Heart, Dumbbell, Baby, Watch, Palette } from 'lucide-react';

const industries = [
  { icon: Shirt, name: 'Fashion & Apparel', stores: '120+ stores' },
  { icon: Smartphone, name: 'Electronics & Tech', stores: '85+ stores' },
  { icon: Home, name: 'Home & Living', stores: '95+ stores' },
  { icon: Utensils, name: 'Food & Beverage', stores: '60+ stores' },
  { icon: Heart, name: 'Beauty & Cosmetics', stores: '75+ stores' },
  { icon: Dumbbell, name: 'Sports & Fitness', stores: '50+ stores' },
  { icon: Baby, name: 'Baby & Kids', stores: '40+ stores' },
  { icon: Watch, name: 'Jewelry & Watches', stores: '35+ stores' },
  { icon: Palette, name: 'Art & Crafts', stores: '30+ stores' },
  { icon: ShoppingBag, name: 'General Retail', stores: '110+ stores' }
];

export function Industries() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Industries We Serve</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Experience Across All Verticals
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We've built successful Shopify stores for businesses in every major industry
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow border border-gray-100 group"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-[#96bf48]/10 to-[#5e8e3e]/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:from-[#96bf48] group-hover:to-[#5e8e3e] transition-all">
                  <Icon className="w-8 h-8 text-[#5e8e3e] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-[#004c3f] mb-1">{industry.name}</h3>
                <p className="text-sm text-gray-500">{industry.stores}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
