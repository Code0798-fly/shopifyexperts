import { Zap, Shield, Layers, Sparkles, RefreshCw, Headphones } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Optimized for speed with best practices for Core Web Vitals and page load times.'
  },
  {
    icon: Shield,
    title: 'Secure & Compliant',
    description: 'Built with security in mind, following PCI-DSS and GDPR compliance standards.'
  },
  {
    icon: Layers,
    title: 'Scalable Architecture',
    description: 'Future-proof solutions that grow with your business from startup to enterprise.'
  },
  {
    icon: Sparkles,
    title: 'Modern Design',
    description: 'Beautiful, conversion-optimized designs that engage customers and drive sales.'
  },
  {
    icon: RefreshCw,
    title: 'Easy Updates',
    description: 'Simple content management and effortless updates without technical knowledge.'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock technical support to keep your store running smoothly.'
  }
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Built for Success
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every store we build comes with these essential features
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl text-[#004c3f] mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
