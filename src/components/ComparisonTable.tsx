import { Check, X } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const features = [
  { name: 'Custom Design', us: true, freelancer: true, agency: true, diy: false },
  { name: 'Mobile Optimization', us: true, freelancer: true, agency: true, diy: true },
  { name: 'SEO Setup', us: true, freelancer: true, agency: true, diy: false },
  { name: 'Performance Optimization', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Security Best Practices', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Custom Features', us: true, freelancer: true, agency: true, diy: false },
  { name: 'App Integration', us: true, freelancer: true, agency: true, diy: true },
  { name: 'Ongoing Support', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Training & Documentation', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Money-Back Guarantee', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Dedicated Project Manager', us: true, freelancer: false, agency: true, diy: false },
  { name: 'Post-Launch Optimization', us: true, freelancer: false, agency: true, diy: false }
];

export function ComparisonTable() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Why Choose Professional Development?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how we compare to other options available in the market
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-4 px-6 text-[#004c3f]">Feature</th>
                <th className="py-4 px-6 text-center">
                  <div className="bg-[#96bf48] text-white px-4 py-2 rounded-lg inline-block">
                    ShopifyExperts
                  </div>
                </th>
                <th className="py-4 px-6 text-center text-gray-700">Freelancer</th>
                <th className="py-4 px-6 text-center text-gray-700">Agency</th>
                <th className="py-4 px-6 text-center text-gray-700">DIY</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-4 px-6 text-gray-700">{feature.name}</td>
                  <td className="py-4 px-6 text-center">
                    {feature.us ? (
                      <Check className="w-6 h-6 text-[#96bf48] mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300 mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {feature.freelancer ? (
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300 mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {feature.agency ? (
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300 mx-auto" />
                    )}
                  </td>
                  <td className="py-4 px-6 text-center">
                    {feature.diy ? (
                      <Check className="w-6 h-6 text-green-500 mx-auto" />
                    ) : (
                      <X className="w-6 h-6 text-gray-300 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
