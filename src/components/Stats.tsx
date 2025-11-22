import { TrendingUp, Users, Award, Globe } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Happy Clients',
    description: 'Trusted by businesses worldwide'
  },
  {
    icon: Award,
    value: '1000+',
    label: 'Projects Completed',
    description: 'Successfully delivered solutions'
  },
  {
    icon: TrendingUp,
    value: '$50M+',
    label: 'Revenue Generated',
    description: 'For our clients combined'
  },
  {
    icon: Globe,
    value: '45+',
    label: 'Countries Served',
    description: 'Global reach and expertise'
  }
];

export function Stats() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#004c3f] to-[#002d25] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Delivering measurable results for businesses of all sizes
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-[#96bf48] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl mb-2 text-[#96bf48]">{stat.value}</div>
                <div className="text-xl mb-2">{stat.label}</div>
                <div className="text-sm text-gray-400">{stat.description}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
