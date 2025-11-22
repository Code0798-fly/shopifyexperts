import { Palette, Code, ShoppingCart, Zap, Database, Wrench, Users, TrendingUp, Lock, Smartphone, Search, Package } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const services = [
  {
    icon: Palette,
    title: 'Custom Theme Development',
    description: 'Unique, conversion-optimized Shopify themes built from scratch to match your brand identity perfectly.',
    features: ['Responsive Design', 'Fast Loading', 'SEO Optimized']
  },
  {
    icon: Code,
    title: 'Theme Customization',
    description: 'Modify existing themes to align with your vision. Add custom features and enhance functionality.',
    features: ['Custom Sections', 'Advanced Features', 'Brand Alignment']
  },
  {
    icon: ShoppingCart,
    title: 'Store Setup & Migration',
    description: 'Complete store setup or seamless migration from other platforms to Shopify without data loss.',
    features: ['Platform Migration', 'Data Transfer', 'Zero Downtime']
  },
  {
    icon: Zap,
    title: 'App Development',
    description: 'Custom Shopify apps tailored to your business needs. Private and public app development.',
    features: ['Custom Logic', 'API Integration', 'Scalable Solutions']
  },
  {
    icon: Database,
    title: 'Third-Party Integrations',
    description: 'Connect your Shopify store with ERP, CRM, inventory systems, and other essential tools.',
    features: ['ERP Integration', 'Payment Gateways', 'Marketing Tools']
  },
  {
    icon: Wrench,
    title: 'Maintenance & Support',
    description: '24/7 ongoing maintenance, updates, bug fixes, and technical support for your store.',
    features: ['24/7 Support', 'Regular Updates', 'Bug Fixes']
  },
  {
    icon: TrendingUp,
    title: 'Performance Optimization',
    description: 'Speed up your store, improve Core Web Vitals, and boost conversion rates.',
    features: ['Speed Optimization', 'SEO Enhancement', 'Mobile Performance']
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native iOS and Android apps for your Shopify store to reach customers on-the-go.',
    features: ['iOS & Android', 'Push Notifications', 'Native Experience']
  },
  {
    icon: Search,
    title: 'SEO & Marketing',
    description: 'Comprehensive SEO optimization and digital marketing strategies to drive traffic.',
    features: ['Technical SEO', 'Content Strategy', 'Analytics Setup']
  },
  {
    icon: Lock,
    title: 'Security & Compliance',
    description: 'Implement security best practices, SSL, PCI compliance, and GDPR requirements.',
    features: ['Security Audits', 'Compliance', 'Data Protection']
  },
  {
    icon: Users,
    title: 'Training & Consultation',
    description: 'Expert consultation and training to help your team manage and grow your store.',
    features: ['Staff Training', 'Strategy Sessions', 'Best Practices']
  },
  {
    icon: Package,
    title: 'Inventory Management',
    description: 'Advanced inventory management solutions with real-time tracking and automation.',
    features: ['Multi-location', 'Auto-sync', 'Reporting']
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Our Services</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Comprehensive Shopify Solutions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From custom development to ongoing support, we offer everything you need to succeed on Shopify
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="hover:shadow-xl transition-shadow border-t-4 border-t-[#96bf48]">
                <CardHeader>
                  <div className="w-14 h-14 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-xl text-[#004c3f]">{service.title}</CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                        <div className="w-1.5 h-1.5 bg-[#96bf48] rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
