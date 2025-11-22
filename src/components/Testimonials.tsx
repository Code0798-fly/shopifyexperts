import { Star, Quote } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, Fashion Boutique',
    company: 'StyleHub',
    content: 'The team transformed our vision into a stunning Shopify store. Our conversion rate increased by 250% in the first three months. Their expertise in custom theme development is unmatched.',
    rating: 5,
    image: 'professional woman entrepreneur'
  },
  {
    name: 'Michael Chen',
    role: 'Founder',
    company: 'TechGear Electronics',
    content: 'Outstanding service from start to finish. They handled our complex product catalog with ease and integrated all our third-party tools seamlessly. The support has been exceptional.',
    rating: 5,
    image: 'asian businessman professional'
  },
  {
    name: 'Emily Rodriguez',
    role: 'Marketing Director',
    company: 'Organic Essentials',
    content: 'We needed a subscription-based store and they delivered beyond expectations. The custom features they built have become our competitive advantage. Highly recommended!',
    rating: 5,
    image: 'hispanic woman professional'
  },
  {
    name: 'David Thompson',
    role: 'Owner',
    company: 'Luxury Timepieces',
    content: 'Their attention to detail and understanding of premium eCommerce is remarkable. They created a store that truly reflects our brand\'s luxury positioning.',
    rating: 5,
    image: 'senior businessman luxury'
  },
  {
    name: 'Lisa Anderson',
    role: 'Operations Manager',
    company: 'Home Decor Co',
    content: 'The interactive features they developed have significantly improved customer engagement. Our bounce rate decreased by 40%. Great team to work with!',
    rating: 5,
    image: 'woman manager professional'
  },
  {
    name: 'James Wilson',
    role: 'Director',
    company: 'FitPro Equipment',
    content: 'They successfully built a hybrid B2B/B2C store that serves both our retail and wholesale customers. The custom pricing logic works flawlessly.',
    rating: 5,
    image: 'fitness business professional'
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Testimonials</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it - hear from businesses we've helped succeed
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="relative hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <Quote className="w-10 h-10 text-[#96bf48]/20 mb-4" />
                
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-[#96bf48] fill-[#96bf48]" />
                  ))}
                </div>

                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>

                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e] rounded-full flex items-center justify-center">
                    <span className="text-white text-lg">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <div className="text-[#004c3f]">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
