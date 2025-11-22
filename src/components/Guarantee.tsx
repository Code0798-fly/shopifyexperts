import { CheckCircle, Shield, Clock, RefreshCw } from 'lucide-react';

const guarantees = [
  {
    icon: Shield,
    title: '100% Money-Back Guarantee',
    description: 'If you\'re not satisfied with our work in the first two weeks, we\'ll refund your deposit in full.'
  },
  {
    icon: Clock,
    title: 'On-Time Delivery Promise',
    description: 'We commit to delivering your project on schedule. If we miss the deadline, you get a 10% discount.'
  },
  {
    icon: CheckCircle,
    title: 'Quality Assurance',
    description: 'Every project undergoes rigorous testing and quality checks before delivery. No compromises.'
  },
  {
    icon: RefreshCw,
    title: 'Free Revisions',
    description: 'We include multiple rounds of revisions to ensure the final product matches your vision perfectly.'
  }
];

export function Guarantee() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Our Guarantees to You
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We stand behind our work with industry-leading guarantees that protect your investment
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {guarantees.map((guarantee, index) => {
            const Icon = guarantee.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white border-2 border-[#96bf48] rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl text-[#004c3f] mb-3">{guarantee.title}</h3>
                    <p className="text-gray-600">{guarantee.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
