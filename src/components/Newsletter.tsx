import { useState } from 'react';
import { Mail, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send to your email service
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <section className="py-24 bg-gradient-to-br from-[#96bf48] to-[#5e8e3e]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="w-8 h-8 text-[#96bf48]" />
        </div>
        
        <h2 className="text-4xl text-white mb-4">
          Stay Updated with Shopify Tips & Insights
        </h2>
        <p className="text-xl text-white/90 mb-8">
          Join 10,000+ store owners receiving our weekly newsletter with expert advice, industry trends, and exclusive resources.
        </p>

        {subscribed ? (
          <div className="bg-white/20 backdrop-blur-sm text-white py-4 px-6 rounded-lg inline-block">
            ✓ Thanks for subscribing! Check your email for confirmation.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto">
            <div className="flex gap-3">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 bg-white border-white"
              />
              <Button type="submit" className="bg-[#004c3f] hover:bg-[#003830] text-white">
                <Send className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-sm text-white/80 mt-3">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
