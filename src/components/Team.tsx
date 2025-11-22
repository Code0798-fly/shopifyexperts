import { Linkedin, Github, Mail } from 'lucide-react';

const team = [
  {
    name: 'Alex Rivera',
    role: 'Lead Shopify Developer',
    expertise: 'Custom Theme Development',
    description: '8+ years of Shopify expertise with 200+ successful projects',
    image: 'developer professional man'
  },
  {
    name: 'Samantha Lee',
    role: 'Senior Developer',
    expertise: 'App Development & APIs',
    description: 'Specialized in complex integrations and custom applications',
    image: 'woman developer professional'
  },
  {
    name: 'Marcus Johnson',
    role: 'UI/UX Designer',
    expertise: 'eCommerce Design',
    description: 'Creating conversion-focused designs that users love',
    image: 'designer professional man'
  },
  {
    name: 'Priya Patel',
    role: 'Project Manager',
    expertise: 'Client Success',
    description: 'Ensuring smooth project delivery and client satisfaction',
    image: 'project manager woman professional'
  }
];

export function Team() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-[#96bf48]/10 rounded-full mb-4">
            <span className="text-[#5e8e3e]">Our Team</span>
          </div>
          <h2 className="text-4xl lg:text-5xl text-[#004c3f] mb-6">
            Meet the Experts
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A passionate team of Shopify specialists dedicated to your success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-48 h-48 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 rounded-full overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#96bf48]/20 to-[#5e8e3e]/20"></div>
                </div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#96bf48] hover:text-white transition-colors">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#96bf48] hover:text-white transition-colors">
                    <Github className="w-4 h-4" />
                  </button>
                  <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#96bf48] hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <h3 className="text-xl text-[#004c3f] mb-1">{member.name}</h3>
              <div className="text-[#96bf48] mb-1">{member.role}</div>
              <div className="text-sm text-gray-500 mb-3">{member.expertise}</div>
              <p className="text-sm text-gray-600">{member.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
