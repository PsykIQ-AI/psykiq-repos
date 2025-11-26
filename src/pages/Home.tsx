import Hero from '../components/Hero';
import Services from '../components/Services';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const Home = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <FloatingLogoAnimation />
      <Hero />
      <Services />
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Home;
