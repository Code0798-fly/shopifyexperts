import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { TrustBadges } from './components/TrustBadges';
import { Services } from './components/Services';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Features } from './components/Features';
import { ShopifyBenefits } from './components/ShopifyBenefits';
import { Process } from './components/Process';
import { Portfolio } from './components/Portfolio';
import { CaseStudy } from './components/CaseStudy';
import { Technologies } from './components/Technologies';
import { Industries } from './components/Industries';
import { Pricing } from './components/Pricing';
import { Guarantee } from './components/Guarantee';
import { ComparisonTable } from './components/ComparisonTable';
import { Stats } from './components/Stats';
import { Testimonials } from './components/Testimonials';
import { Team } from './components/Team';
import { Certifications } from './components/Certifications';
import { FAQ } from './components/FAQ';
import { Blog } from './components/Blog';
import { Newsletter } from './components/Newsletter';
import { CTASection } from './components/CTASection';
import { ContactForm } from './components/ContactForm';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <TrustBadges />
      <Services />
      <WhyChooseUs />
      <Features />
      <ShopifyBenefits />
      <Process />
      <Portfolio />
      <CaseStudy />
      <Technologies />
      <Industries />
      <Stats />
      <Pricing />
      <Guarantee />
      <ComparisonTable />
      <Testimonials />
      <Certifications />
      <Team />
      <FAQ />
      <Blog />
      <Newsletter />
      <CTASection />
      <ContactForm />
      <Footer />
    </div>
  );
}