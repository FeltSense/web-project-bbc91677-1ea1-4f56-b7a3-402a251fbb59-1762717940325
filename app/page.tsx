import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import Services from '../components/Services';
import FeaturedProperties from '../components/FeaturedProperties';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Services />
      <FeaturedProperties />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
