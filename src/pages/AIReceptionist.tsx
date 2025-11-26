import { Phone, ArrowLeft, CheckCircle, Calendar, Clock, Globe, Mic, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const AIReceptionist = () => {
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
                <Phone className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  AI Receptionist
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                A human-like AI voice agent that answers your calls, schedules appointments, answers common questions, and collects customer information with natural, professional conversations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Mic className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Natural Voice AI</h3>
                <p className="text-gray-400">Ultra-realistic voice technology that sounds genuinely human, creating comfortable, natural phone conversations.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Calendar className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Smart Scheduling</h3>
                <p className="text-gray-400">Integrates with your calendar to book appointments automatically, checking availability and sending confirmations.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Clock className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">24/7 Availability</h3>
                <p className="text-gray-400">Never miss a call again. Your AI receptionist answers every call, day or night, weekends and holidays included.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Shield className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Call Recording</h3>
                <p className="text-gray-400">Every call is recorded and transcribed for your records, compliance, and quality assurance purposes.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">Your Perfect Front Desk Solution</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Massive Savings on Receptionist Costs</h4>
                    <p className="text-gray-400">Eliminate the need for full-time reception staff while providing better, more consistent customer service.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Handle Multiple Calls Simultaneously</h4>
                    <p className="text-gray-400">Never put customers on hold. Our AI can handle unlimited concurrent calls with zero wait time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Customized for Your Business</h4>
                    <p className="text-gray-400">Trained on your specific business information, services, and FAQs to provide accurate, helpful responses.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Multiple Voice Options</h4>
                    <p className="text-gray-400">Choose from various professional voices that match your brand personality and customer expectations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Seamless CRM Integration</h4>
                    <p className="text-gray-400">Automatically logs call details, appointments, and customer information directly into your existing systems.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Automatic Handoff</h4>
                    <p className="text-gray-400">If a customer wants to speak to a human, our system will automatically transfer them to a phone number of your choice.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-10 text-center">
              <Globe className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Ready to Upgrade Your Phone System?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Join forward-thinking businesses that have transformed their phone operations with AI. Provide better service while reducing costs.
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

export default AIReceptionist;
