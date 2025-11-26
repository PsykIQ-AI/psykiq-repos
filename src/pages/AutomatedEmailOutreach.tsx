import { MessageSquare, ArrowLeft, CheckCircle, Mail, Users, Target, BarChart, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const AutomatedEmailOutreach = () => {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500 text-black text-sm font-bold rounded-full mb-6">
                <span>BEST FOR SALES</span>
              </div>
              <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/30 rounded-2xl flex items-center justify-center mb-6">
                <MessageSquare className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  Automated Email Outreach
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                An intelligent cold email system that finds qualified leads, crafts personalized messages, and sends up to 2,500 emails daily. Reduce Sales team costs while scaling outreach.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Target className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Advanced Lead Discovery</h3>
                <p className="text-gray-400">We teach you how to use LinkedIn Sales Navigator and AI tools to build an outreach list that includes the decision makers in the industries and businesses you want to target.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Mail className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Personalized at Scale</h3>
                <p className="text-gray-400">Each email is customized based on recipient data, ensuring messages feel personal and relevant, not automated.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Users className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Smart Follow-Ups</h3>
                <p className="text-gray-400">Automated follow-up sequences that stop once the prospect responds, allowing you to take over and make the sale.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <BarChart className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Performance Analytics</h3>
                <p className="text-gray-400">Track open rates, click rates, and responses in real-time. See what's working and optimize continuously.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">Transform Your Sales Outreach</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Send 2,500 Emails Daily</h4>
                    <p className="text-gray-400">Reach massive scale without hiring a large sales team. Our system handles the volume while maintaining quality and personalization.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Slash Sales Costs</h4>
                    <p className="text-gray-400">Perfect for startups and small teams. Get the results of a full sales team at a fraction of the cost.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Fully Customizable Campaigns</h4>
                    <p className="text-gray-400">Tailor every aspect to your offer, industry, and target audience. Complete control over messaging and timing.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">High Deliverability</h4>
                    <p className="text-gray-400">Advanced warming strategies and domain reputation management ensure your emails land in inboxes, not spam folders.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-10 text-center">
              <Zap className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Ready to Scale Your Sales?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Stop letting qualified leads slip away. Start reaching thousands of potential customers every day with intelligent, personalized outreach that converts.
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

export default AutomatedEmailOutreach;
