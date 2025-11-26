import { Bot, ArrowLeft, CheckCircle, MessageCircle, Clock, BarChart, Users, Zap, Code, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const CustomerSupportBots = () => {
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
                <Bot className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  Customer Support Bots
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                Businesses everywhere want to implement AI solutions, but have no clue where to start. We take care of that. Take a look at our systems and see how they can work for you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <MessageCircle className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Natural Conversations</h3>
                <p className="text-gray-400">Advanced NLP ensures your customers get human-like responses without confusing language or robotic interactions.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Clock className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Instant Response Times</h3>
                <p className="text-gray-400">Never leave customers waiting. These bots respond in fractions of a second, assisting customers with any questions they have.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <BarChart className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Analytics Dashboard</h3>
                <p className="text-gray-400">Track performance metrics like common customer questions and sentiment to identify areas for improvement.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Users className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Seamless Handoff</h3>
                <p className="text-gray-400">Complex issues? Our bots intelligently transfer to human agents when needed, maintaining full conversation context.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Code className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Easy Implementation</h3>
                <p className="text-gray-400">Once the bot is built, easily attach it to your website with a small piece of code we provide. We can do this or send this to your website designer.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <BookOpen className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Custom Knowledge Base</h3>
                <p className="text-gray-400">Train your bot with FAQs, internal policies, and information not publicly available to make your bot an expert on your business, equipped for any customer question.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">Why Choose Our Customer Support Bots?</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Reduce Support Costs</h4>
                    <p className="text-gray-400">Handle thousands of inquiries simultaneously without adding staff, dramatically lowering operational cost, and freeing up time.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">24/7 Availability</h4>
                    <p className="text-gray-400">Your customers get instant help any time, day or night, across all time zones without any downtime.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Multi-Channel Support</h4>
                    <p className="text-gray-400">Deploy across your website, mobile app, social media, and messaging platforms from a single dashboard.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Contextual Memory</h4>
                    <p className="text-gray-400">Our bots remember conversations with users, informing future replies to eliminate confusion.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-10 text-center">
              <Zap className="w-12 h-12 text-teal-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Customer Support?</h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of businesses that have revolutionized their customer service with our AI-powered support bots. Start your free consultation today.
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

export default CustomerSupportBots;
