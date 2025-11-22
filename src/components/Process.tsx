import { MessageSquare, FileSearch, Code2, TestTube, Rocket, HeadphonesIcon } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Discovery & Consultation',
    description: 'We start by understanding your business goals, target audience, and technical requirements through detailed consultation.',
    duration: 'Week 1'
  },
  {
    icon: FileSearch,
    title: 'Planning & Strategy',
    description: 'Our team creates a comprehensive project plan, wireframes, and technical architecture tailored to your needs.',
    duration: 'Week 1-2'
  },
  {
    icon: Code2,
    title: 'Development',
    description: 'Expert developers bring your vision to life with clean, efficient code following Shopify best practices.',
    duration: 'Week 2-6'
  },
  {
    icon: TestTube,
    title: 'Testing & QA',
    description: 'Rigorous testing across devices, browsers, and scenarios to ensure flawless functionality and user experience.',
    duration: 'Week 6-7'
  },
  {
    icon: Rocket,
    title: 'Launch',
    description: 'Seamless deployment to production with monitoring and optimization for peak performance.',
    duration: 'Week 7-8'
  },
  {
    icon: HeadphonesIcon,
    title: 'Support & Maintenance',
    description: 'Ongoing support, updates, and enhancements to keep your store running smoothly and growing.',
    duration: 'Ongoing'
  }
];

export function Process() {
  return (
    <section id="process" className="py-24 bg-gradient-to-br from-[#004c3f] to-[#002d25] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-6">
            Our Development Process
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A proven methodology that ensures successful project delivery every time
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8 border border-white/20 hover:bg-white/15 transition-all">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-[#96bf48] rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm text-[#96bf48] mb-1">{step.duration}</div>
                      <h3 className="text-xl mb-2">{step.title}</h3>
                    </div>
                  </div>
                  <p className="text-gray-300">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#96bf48]/30"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
