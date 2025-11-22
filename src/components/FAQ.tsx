import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

const faqs = [
  {
    question: 'How long does it take to build a Shopify store?',
    answer: 'The timeline varies based on complexity. A basic store can be ready in 2-3 weeks, while a custom store with advanced features typically takes 6-8 weeks. We provide a detailed timeline during the consultation phase.'
  },
  {
    question: 'Do you provide ongoing support after launch?',
    answer: 'Yes! All our packages include post-launch support. We offer various support plans ranging from basic maintenance to comprehensive ongoing development and optimization services.'
  },
  {
    question: 'Can you migrate my existing store to Shopify?',
    answer: 'Absolutely! We specialize in seamless migrations from platforms like WooCommerce, Magento, BigCommerce, and others. We ensure zero data loss and minimal downtime during the migration process.'
  },
  {
    question: 'What is your refund policy?',
    answer: 'We offer a satisfaction guarantee. If you\'re not happy with our work during the first two weeks, we\'ll refund your deposit. After development begins, refunds are prorated based on work completed.'
  },
  {
    question: 'Do you work with Shopify Plus?',
    answer: 'Yes! Our team is experienced with Shopify Plus and can help you leverage its advanced features including custom checkout, automation, and enterprise-level capabilities.'
  },
  {
    question: 'Can you integrate third-party apps and services?',
    answer: 'Definitely. We integrate all major third-party services including ERPs, CRMs, payment gateways, marketing tools, inventory management systems, and custom APIs.'
  },
  {
    question: 'Do you offer SEO services?',
    answer: 'Yes, all our stores include basic SEO optimization. We also offer comprehensive SEO packages including technical SEO, content strategy, and ongoing optimization.'
  },
  {
    question: 'What if I need changes after the store is launched?',
    answer: 'We offer flexible support plans for post-launch changes. You can either purchase additional development hours or subscribe to our monthly maintenance plan for ongoing updates and enhancements.'
  },
  {
    question: 'Can you help with store performance and speed?',
    answer: 'Absolutely! We specialize in performance optimization including code optimization, image compression, app audits, and implementing best practices to achieve excellent Core Web Vitals scores.'
  },
  {
    question: 'Do you sign NDAs?',
    answer: 'Yes, we\'re happy to sign non-disclosure agreements to protect your business ideas and confidential information. Your privacy and security are our top priorities.'
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">FAQ</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about our Shopify development services
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border border-gray-200 rounded-lg px-6"
            >
              <AccordionTrigger className="text-left text-[#004c3f] hover:text-[#96bf48]">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
