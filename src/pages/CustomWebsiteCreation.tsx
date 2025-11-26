import { Users, ArrowLeft, CheckCircle, Smartphone, Rocket, Search, Zap, Code, Palette, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const CustomWebsiteCreation = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <FloatingLogoAnimation />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 via-transparent to-transparent"></div>
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `linear-gradient(rgba(20, 184, 166, 0.2) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(20, 184, 166, 0.2) 1px, transparent 1px)`,
              backgroundSize: '50px 50px',
              animation: 'grid-scroll 20s linear infinite'
            }}
          />
        </div>

        <Header />

        <div className="relative z-10 pt-24 pb-12">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/products" className="inline-flex items-center gap-2 text-teal-400 hover:text-teal-300 mb-8 transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Back to Products
            </Link>

            <div className="mb-12">
              <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/30 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  Custom Website Creation
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                Professional, AI-optimized websites designed to convert visitors into customers. Built to your exact specifications using the best web-building tools available today.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Palette className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Custom Brand Design</h3>
                <p className="text-gray-400">Every element tailored to your brand identity, creating a unique online presence that stands out from competitors.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Smartphone className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Mobile-First Responsive</h3>
                <p className="text-gray-400">Flawless experience across all devices. Your site looks perfect whether viewed on phone, tablet, or desktop.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Search className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">SEO Optimized</h3>
                <p className="text-gray-400">Built with search engines in mind. Proper structure, metadata, and performance optimization to rank higher.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Rocket className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
                <p className="text-gray-400">Optimized for speed with modern technologies. Fast loading times mean better user experience and higher conversions.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">More Than Just A Website</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Conversion-Focused Design</h4>
                    <p className="text-gray-400">Every element strategically placed to guide visitors toward taking action. We design for results, not just aesthetics.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">AI-Powered Features</h4>
                    <p className="text-gray-400">Integrate chatbots, lead capture, and other AI tools seamlessly into your website for enhanced functionality.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Analytics & Tracking</h4>
                    <p className="text-gray-400">Comprehensive analytics setup to track visitor behavior, conversions, and ROI from day one.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Modern Tech Stack</h4>
                    <p className="text-gray-400">Our tools support modern frameworks like React, Tailwind CSS, and TypeScript. When appropriate for your project, we implement the best stack for long-term performance.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Full Content Management</h4>
                    <p className="text-gray-400">Easy-to-use CMS integration so you can update content, images, and pages without technical knowledge.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Secure & Reliable</h4>
                    <p className="text-gray-400">Enterprise-grade hosting with SSL certificates, regular backups, and 99.9% uptime guarantee.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">You Own Your Code</h4>
                    <p className="text-gray-400">Unlike "page builder websites," your site is real code. Export, migrate, or scale it anytime—your business owns it fully.</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-teal-500/20">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1 text-green-400">Special Offer</h4>
                    <p className="text-gray-300">Get 25% off a Chatbot set-up fee when you build a website with us.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-10 text-center">
              <Code className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Ready to Build Your Dream Website?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Your website is often the first impression potential customers have of your business. Make it count with a professionally designed, high-converting website.
              </p>
              <div className="flex justify-center">
                <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-teal-500 hover:bg-teal-500/10 text-teal-400 font-semibold rounded-lg transition-all duration-300">
                  Get Started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ScrollToTopButton />

      <style>{`
        @keyframes grid-scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(50px);
          }
        }
      `}</style>
    </div>
  );
};

export default CustomWebsiteCreation;
