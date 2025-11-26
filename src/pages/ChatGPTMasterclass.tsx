import { TrendingUp, ArrowLeft, CheckCircle, Video, FileText, MessageCircle, Lightbulb, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const ChatGPTMasterclass = () => {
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
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-black text-sm font-bold rounded-full mb-6">
                <span>COMING SOON</span>
              </div>
              <div className="w-20 h-20 bg-teal-500/10 border border-teal-500/30 rounded-2xl flex items-center justify-center mb-6">
                <TrendingUp className="w-10 h-10 text-teal-400" />
              </div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  ChatGPT Masterclass
                </span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed max-w-3xl">
                A comprehensive live training session where we teach you how to use ChatGPT and other LLMs as an extra employee and assistant. Learn how to decrease workload and increase productivity to drive your business forward.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Video className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Live Interactive Call</h3>
                <p className="text-gray-400">Join us for a hands-on training session where you'll learn practical techniques you can implement immediately.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <FileText className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Comprehensive Guide</h3>
                <p className="text-gray-400">Receive a detailed written guide covering all techniques, prompts, and strategies discussed during the masterclass.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <MessageCircle className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Q&A Session</h3>
                <p className="text-gray-400">Get your specific questions answered by our experts who use AI daily to run efficient businesses.</p>
              </div>
              <div className="bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-xl p-6">
                <Users className="w-8 h-8 text-teal-400 mb-4" />
                <h3 className="text-xl font-bold mb-2">Recorded Access</h3>
                <p className="text-gray-400">Can't attend live? No problem. Full recording available for re-watching anytime you need a refresher.</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-10 mb-12">
              <h2 className="text-3xl font-bold mb-6">Master AI for Business Success</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Prompt Engineering Mastery</h4>
                    <p className="text-gray-400">Learn the art and science of crafting prompts that get you exactly what you need from AI tools.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Workflow Automation</h4>
                    <p className="text-gray-400">Discover how to integrate ChatGPT into your daily workflows to save hours every week on repetitive tasks.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Advanced Use Cases</h4>
                    <p className="text-gray-400">Explore real-world applications across marketing, sales, customer service, content creation, and operations.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Best Practices & Pitfalls</h4>
                    <p className="text-gray-400">Learn what works, what doesn't, and how to avoid common mistakes that waste time and produce poor results.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-6 h-6 text-teal-400 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-1">Tool Ecosystem Overview</h4>
                    <p className="text-gray-400">Beyond ChatGPT, discover the full landscape of AI tools that can complement your business operations.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-b from-orange-500/5 to-transparent border border-orange-500/20 rounded-2xl p-10 text-center mb-12">
              <Lightbulb className="w-12 h-12 text-orange-400 mx-auto mb-4" />
              <h2 className="text-3xl font-bold mb-4">Coming Soon</h2>
              <p className="text-gray-400 text-lg mb-6 max-w-2xl mx-auto">
                We're finalizing the curriculum and schedule for this masterclass. Want to be the first to know when it launches?
              </p>
              <Link to="/contact" className="px-8 py-4 bg-transparent border-2 border-teal-500 hover:bg-teal-500/10 text-teal-400 font-semibold rounded-lg transition-all duration-300">
                Get Started
              </Link>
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

export default ChatGPTMasterclass;
