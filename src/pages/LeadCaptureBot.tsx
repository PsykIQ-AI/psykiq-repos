import { Workflow, ArrowLeft, CheckCircle, Target, Database, Zap, TrendingUp, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const LeadCaptureBot = () => {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                <span className="text-teal-400 text-sm font-bold">MOST POPULAR</span>
              </div>
              <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/30 rounded-2xl flex items-center justify-center mb-6">
                <Workflow className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  Lead Capture & Qualification Bot
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                Never miss a potential customer again. Our intelligent bot engages visitors, captures their information, and qualifies leads based on your exact specifications.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Target className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Smart Engagement</h3>
                <p className="text-gray-400">Engages with website visitors, encouraging them to enter their contact information and helps them walk through a qualification process.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Filter className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Custom Qualification</h3>
                <p className="text-gray-400">Define your ideal customer criteria and let the bot qualify leads automatically based on your specifications.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Database className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">CRM Integration</h3>
                <p className="text-gray-400">Seamlessly integrates with a CRM, automatically sorting qualified and unqualified leads.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <TrendingUp className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Real-Time Notifications</h3>
                <p className="text-gray-400">Get instant alerts when high-value leads are captured so your team can follow up while interest is hot.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">Turn Website Visitors Into Qualified Leads</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Higher Conversion Rates</h4>
                    <p className="text-gray-400">This bot automatically engages with visitors, increasing conversion rates and taking the first step in client relations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Auto-send Optionality</h4>
                    <p className="text-gray-400">Automatically send qualifiers any materials or links you need them to view after qualifying.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Works While You Sleep</h4>
                    <p className="text-gray-400">Capture and qualify leads 24/7, even outside business hours, ensuring you never miss an opportunity.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Combine With Other Bots</h4>
                    <p className="text-gray-400">Stack with our customer support or receptionist bots for a complete automated customer engagement system.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-10 text-center">
              <Zap className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Ready to Capture More Qualified Leads?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Stop losing potential customers. Start converting more visitors into qualified leads today with our proven lead capture and qualification system.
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

export default LeadCaptureBot;
