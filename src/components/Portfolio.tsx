import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const projects = [
  {
    title: 'Fashion Boutique Store',
    category: 'Fashion & Apparel',
    description: 'Complete custom theme development with advanced filtering and personalization features.',
    tags: ['Custom Theme', 'Liquid', 'JavaScript'],
    results: '+250% conversion rate',
    image: 'fashion boutique shopify'
  },
  {
    title: 'Electronics Marketplace',
    category: 'Electronics',
    description: 'Multi-vendor marketplace integration with complex product configurations and comparison tools.',
    tags: ['App Development', 'API Integration', 'Custom Features'],
    results: '500k+ monthly visitors',
    image: 'electronics store shopify'
  },
  {
    title: 'Organic Food Store',
    category: 'Food & Beverage',
    description: 'Subscription-based store with custom delivery scheduling and recurring order management.',
    tags: ['Subscription', 'Custom Checkout', 'Automation'],
    results: '+180% repeat customers',
    image: 'organic food store'
  },
  {
    title: 'Luxury Watch Brand',
    category: 'Luxury Goods',
    description: 'Premium theme with 3D product visualization and virtual try-on capabilities.',
    tags: ['3D Integration', 'AR Features', 'Premium Design'],
    results: '$2M+ annual revenue',
    image: 'luxury watches store'
  },
  {
    title: 'Home Decor Emporium',
    category: 'Home & Living',
    description: 'Visual commerce experience with room planning tools and style quiz.',
    tags: ['Interactive Features', 'Quiz Builder', 'Custom Theme'],
    results: '+300% engagement',
    image: 'home decor interior'
  },
  {
    title: 'Fitness Equipment Store',
    category: 'Sports & Fitness',
    description: 'B2B and B2C hybrid store with wholesale pricing and bulk ordering features.',
    tags: ['B2B Features', 'Wholesale', 'Custom Pricing'],
    results: '1000+ B2B clients',
    image: 'fitness equipment gym'
  }
];

export function Portfolio() {
  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Our Work</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our portfolio of successful Shopify stores across various industries
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="group hover:shadow-2xl transition-all overflow-hidden">
              <div className="relative h-64 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-[#004c3f]/10 group-hover:bg-[#004c3f]/20 transition-colors"></div>
                <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-6 h-6 text-[#004c3f]" />
                </div>
              </div>
              <CardContent className="p-6">
                <div className="text-sm text-[#96bf48] mb-2">{project.category}</div>
                <h3 className="text-xl text-[#004c3f] mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, idx) => (
                    <Badge key={idx} variant="secondary" className="bg-gray-100 text-gray-700">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <div className="text-sm text-gray-500">Results</div>
                  <div className="text-[#5e8e3e]">{project.results}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
