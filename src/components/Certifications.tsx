import { Award, Star, CheckCircle, Shield } from 'lucide-react';

export function Certifications() {
  const certifications = [
    'Shopify Partner',
    'Shopify Plus Partner',
    'Google Analytics Certified',
    'Meta Business Partner',
    'Klaviyo Partner',
    'Yotpo Partner',
    'Recharge Partner',
    'ISO 9001:2015 Certified'
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl text-[#004c3f] mb-4">
            Certified & Trusted Partners
          </h2>
          <p className="text-gray-600">
            Our certifications demonstrate our commitment to excellence and industry best practices
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 text-center border border-gray-200 hover:border-[#96bf48] transition-colors"
            >
              <Award className="w-8 h-8 text-[#96bf48] mx-auto mb-3" />
              <div className="text-sm text-[#004c3f]">{cert}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
