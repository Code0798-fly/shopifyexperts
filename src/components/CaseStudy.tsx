import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export function CaseStudy() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#004c3f] to-[#002d25] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-4 py-2 bg-white/10 rounded-full mb-6">
              <span className="text-[#96bf48]">Featured Case Study</span>
            </div>
            <h2 className="text-4xl lg:text-5xl mb-6">
              How We Increased Revenue by 350% for a Fashion Brand
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              A complete store redesign with custom features, performance optimization, and strategic integrations resulted in massive growth.
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xl mb-3 text-[#96bf48]">The Challenge</h3>
                <p className="text-gray-300">
                  The client had an outdated store with poor mobile experience, slow load times, and limited payment options. They were struggling to compete in their niche.
                </p>
              </div>
              
              <div>
                <h3 className="text-xl mb-3 text-[#96bf48]">Our Solution</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                    Custom mobile-first theme design
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                    Performance optimization (2s to 0.8s load time)
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                    Multiple payment gateway integration
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                    Advanced filtering and search functionality
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                    Email marketing automation setup
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20">
              <h3 className="text-2xl mb-8 text-center">Results After 6 Months</h3>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#96bf48] rounded-full flex items-center justify-center mx-auto mb-3">
                    <TrendingUp className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl text-[#96bf48] mb-1">+350%</div>
                  <div className="text-sm text-gray-300">Revenue Growth</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#96bf48] rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl text-[#96bf48] mb-1">+280%</div>
                  <div className="text-sm text-gray-300">Traffic Increase</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#96bf48] rounded-full flex items-center justify-center mx-auto mb-3">
                    <ShoppingCart className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl text-[#96bf48] mb-1">+195%</div>
                  <div className="text-sm text-gray-300">Conversion Rate</div>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#96bf48] rounded-full flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl text-[#96bf48] mb-1">+420%</div>
                  <div className="text-sm text-gray-300">ROI</div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <p className="text-gray-300 italic">
                "The team's expertise transformed our business. We went from struggling to stay afloat to becoming one of the top players in our market. Their ongoing support has been invaluable."
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-12 h-12 bg-[#96bf48] rounded-full flex items-center justify-center">
                  <span className="text-white text-lg">J</span>
                </div>
                <div>
                  <div>Jessica Martinez</div>
                  <div className="text-sm text-gray-400">Founder, StyleHub Fashion</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
