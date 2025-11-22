export function Technologies() {
  const technologies = [
    { name: 'Shopify Liquid', category: 'Template Language' },
    { name: 'React & Next.js', category: 'Frontend' },
    { name: 'Node.js', category: 'Backend' },
    { name: 'GraphQL & REST APIs', category: 'APIs' },
    { name: 'Shopify Plus', category: 'Platform' },
    { name: 'Hydrogen', category: 'Framework' },
    { name: 'Polaris', category: 'UI Framework' },
    { name: 'Klaviyo', category: 'Email Marketing' },
    { name: 'Yotpo', category: 'Reviews' },
    { name: 'Bold Apps', category: 'Extensions' },
    { name: 'Recharge', category: 'Subscriptions' },
    { name: 'Shogun', category: 'Page Builder' }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Technologies We Master
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We leverage the latest tools and technologies to build cutting-edge Shopify solutions
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div className="text-lg text-[#004c3f] mb-1">{tech.name}</div>
              <div className="text-sm text-gray-500">{tech.category}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
