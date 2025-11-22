import { Calendar, Clock, ArrowRight, Tag } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const blogPosts = [
  {
    title: '10 Shopify SEO Best Practices to Boost Your Store Rankings',
    excerpt: 'Learn essential SEO techniques to improve your Shopify store visibility and drive more organic traffic.',
    category: 'SEO',
    date: 'Nov 15, 2024',
    readTime: '8 min read',
    image: 'seo optimization laptop',
    tags: ['SEO', 'Marketing', 'Traffic']
  },
  {
    title: 'Custom vs. Theme: Which is Right for Your Shopify Store?',
    excerpt: 'Understand the pros and cons of custom theme development versus using pre-built themes for your store.',
    category: 'Development',
    date: 'Nov 12, 2024',
    readTime: '6 min read',
    image: 'web development code',
    tags: ['Themes', 'Development', 'Guide']
  },
  {
    title: 'How to Optimize Shopify Store Performance in 2024',
    excerpt: 'Step-by-step guide to improving your store speed, Core Web Vitals, and overall performance.',
    category: 'Performance',
    date: 'Nov 8, 2024',
    readTime: '10 min read',
    image: 'website performance speed',
    tags: ['Performance', 'Speed', 'Optimization']
  },
  {
    title: 'Shopify Plus vs. Standard: Is the Upgrade Worth It?',
    excerpt: 'Detailed comparison of Shopify Plus features and benefits to help you decide if it\'s right for your business.',
    category: 'Platform',
    date: 'Nov 5, 2024',
    readTime: '7 min read',
    image: 'ecommerce platform comparison',
    tags: ['Shopify Plus', 'Enterprise', 'Comparison']
  },
  {
    title: 'Top 15 Shopify Apps Every Store Owner Needs',
    excerpt: 'Curated list of essential Shopify apps that will help you automate, optimize, and grow your store.',
    category: 'Apps',
    date: 'Nov 1, 2024',
    readTime: '12 min read',
    image: 'shopify apps mobile',
    tags: ['Apps', 'Tools', 'Automation']
  },
  {
    title: 'Building a Headless Shopify Store with Hydrogen',
    excerpt: 'Learn how to create a modern, lightning-fast headless commerce experience using Shopify Hydrogen.',
    category: 'Advanced',
    date: 'Oct 28, 2024',
    readTime: '15 min read',
    image: 'headless commerce development',
    tags: ['Hydrogen', 'Headless', 'Advanced']
  },
  {
    title: 'Conversion Rate Optimization for Shopify Stores',
    excerpt: 'Proven strategies to increase your store conversion rate and maximize revenue from existing traffic.',
    category: 'CRO',
    date: 'Oct 25, 2024',
    readTime: '9 min read',
    image: 'conversion optimization analytics',
    tags: ['CRO', 'Conversion', 'Revenue']
  },
  {
    title: 'Setting Up Multi-Currency for International Sales',
    excerpt: 'Complete guide to implementing multi-currency functionality and expanding your store globally.',
    category: 'International',
    date: 'Oct 20, 2024',
    readTime: '8 min read',
    image: 'international ecommerce global',
    tags: ['International', 'Currency', 'Global']
  },
  {
    title: 'Shopify Checkout Customization: Complete Guide',
    excerpt: 'Everything you need to know about customizing the Shopify checkout experience for higher conversions.',
    category: 'Checkout',
    date: 'Oct 15, 2024',
    readTime: '11 min read',
    image: 'checkout process ecommerce',
    tags: ['Checkout', 'Customization', 'UX']
  }
];

export function Blog() {
  return (
    <section id="blog" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Blog & Resources</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Latest Insights & Tips
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest Shopify trends, best practices, and expert advice
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all overflow-hidden cursor-pointer">
              <div className="relative h-48 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <div className="absolute inset-0 bg-[#004c3f]/10 group-hover:bg-[#004c3f]/20 transition-colors"></div>
                <div className="absolute top-4 left-4">
                  <Badge className="bg-[#96bf48] text-white">{post.category}</Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>

                <h3 className="text-xl text-[#004c3f] mb-3 group-hover:text-[#96bf48] transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4">{post.excerpt}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.map((tag, idx) => (
                    <div key={idx} className="flex items-center gap-1 text-xs text-gray-500">
                      <Tag className="w-3 h-3" />
                      {tag}
                    </div>
                  ))}
                </div>

                <button className="flex items-center gap-2 text-[#96bf48] hover:gap-3 transition-all">
                  Read More <ArrowRight className="w-4 h-4" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 px-8 py-3 bg-[#004c3f] text-white rounded-lg hover:bg-[#003830] transition-colors">
            View All Articles <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
