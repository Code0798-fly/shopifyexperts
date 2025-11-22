import { Award, Shield, Users, TrendingUp } from 'lucide-react';

export function TrustBadges() {
  return (
    <section className="py-16 bg-white border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-[#96bf48]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Award className="w-8 h-8 text-[#96bf48]" />
            </div>
            <div className="text-sm text-gray-600">Shopify Partner</div>
            <div className="text-xs text-gray-500">Certified & Verified</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-[#96bf48]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Shield className="w-8 h-8 text-[#96bf48]" />
            </div>
            <div className="text-sm text-gray-600">Money-Back</div>
            <div className="text-xs text-gray-500">100% Guarantee</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-[#96bf48]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <Users className="w-8 h-8 text-[#96bf48]" />
            </div>
            <div className="text-sm text-gray-600">500+ Clients</div>
            <div className="text-xs text-gray-500">Trusted Worldwide</div>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-[#96bf48]/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="w-8 h-8 text-[#96bf48]" />
            </div>
            <div className="text-sm text-gray-600">98% Success</div>
            <div className="text-xs text-gray-500">Project Delivery</div>
          </div>
        </div>
      </div>
    </section>
  );
}
