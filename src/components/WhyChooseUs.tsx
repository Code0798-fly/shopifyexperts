import { Award, Shield, Clock, HeartHandshake, Target, Rocket } from 'lucide-react';

const reasons = [
  {
    icon: Award,
    title: 'Certified Experts',
    description: 'Our team consists of Shopify certified developers with years of experience building successful stores.'
  },
  {
    icon: Shield,
    title: 'Quality Guaranteed',
    description: 'We follow industry best practices and provide quality assurance testing for every project.'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery',
    description: 'We respect deadlines and deliver projects on schedule without compromising quality.'
  },
  {
    icon: HeartHandshake,
    title: 'Client-Focused Approach',
    description: 'Your success is our priority. We work closely with you throughout the entire development process.'
  },
  {
    icon: Target,
    title: 'Results-Driven',
    description: 'We focus on delivering solutions that increase conversions and drive measurable business growth.'
  },
  {
    icon: Rocket,
    title: 'Scalable Solutions',
    description: 'Our development approach ensures your store can grow and scale with your business needs.'
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Why Choose Us?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Partner with a team that's committed to your eCommerce success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-xl text-[#004c3f] mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
