import { Bot, Workflow, Phone, Zap, MessageSquare, TrendingUp, Users, ArrowRight, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const products = [
  {
    icon: Bot,
    title: 'Customer Support Bots',
    description: 'Intelligent AI chatbots that handle customer inquiries 24/7, reducing response time and increasing satisfaction.',
    comingSoon: false,
    bestFor: null,
    link: '/products/customer-support-bots',
    features: [
      'Natural language processing',
      'Fast, realistic response times',
      'Precise answers without confusing language',
      'Analytics Dashboard',
      'Multi-channel support (web, mobile, social)',
      'Seamless handoff to human agents'
    ],
    pricing: 'Custom pricing based on usage',
    popular: false
  },
  {
    icon: Workflow,
    title: 'Lead Capture & Qualification Bot',
    comingSoon: false,
    bestFor: null,
    link: '/products/lead-capture-bot',
    description: 'A customer-facing bot that collects lead information and walks them through a qualifying process, then sends their info to an easy-to-use database.',
    features: [
      'CRM integration',
      'Bases qualifiers on your specifications',
      'Lead pipeline automation',
      'Can be combined with other bots',
      'Custom qualification criteria',
      'Real-time lead notifications'
    ],
    pricing: 'Starting at $499/month',
    popular: true
  },
  {
    icon: Phone,
    title: 'AI Receptionist',
    comingSoon: false,
    bestFor: null,
    link: '/products/ai-receptionist',
    description: 'Human-like AI voice agent that takes inbound calls with the ability to answer common questions, handle appointment setting, and collect customer contact information.',
    features: [
      'Natural conversations',
      'Appointment scheduling',
      '24/7 Uptime',
      'Multiple voice options',
      'Calendar integration',
      'Call recording and transcription'
    ],
    pricing: 'Starting at $399/month',
    popular: false
  },
  {
    icon: MessageSquare,
    title: 'Automated Email Outreach',
    comingSoon: false,
    bestFor: 'Sales',
    link: '/products/automated-email-outreach',
    description: 'An automated cold email outreach system that helps you find possible leads and automatically sends them an outreach email. Capable of sending up to 2,500 emails daily, this system can reduce the cost of having a sales team by 50%+.',
    features: [
      'Finds leads for you',
      'Personalized outreach emails',
      'Performance analytics',
      'Up to 2,500 emails a day',
      'Automated follow-up sequences',
      'Customizable for your offer',
      'Perfect for start-ups and small sales teams'
    ],
    popular: false
  },
  {
    icon: TrendingUp,
    title: 'ChatGPT Masterclass',
    description: 'A live call where we teach you how to use ChatGPT and other LLMs as an extra employee and assistant. Learn how to decrease workload and increase productivity to drive your business forward.',
    comingSoon: true,
    bestFor: null,
    link: '/products/chatgpt-masterclass',
    features: [
      'Live call',
      'Recorded for re-watching',
      'Q&A session',
      'Written guide',
      'GPT mastery'
    ],
    pricing: 'Starting at $299/month',
    popular: false
  },
  {
    icon: Users,
    title: 'Custom Website Creation',
    description: 'Professional, AI-optimized websites designed to convert visitors into customers. Built out to your specifications with the best web-building tools available.',
    comingSoon: false,
    bestFor: null,
    link: '/products/custom-website-creation',
    features: [
      'Custom design tailored to your brand',
      'Mobile-responsive layouts',
      'SEO optimization',
      'Fast loading speeds',
      'Analytics and tracking'
    ],
    pricing: 'Starting at $2,999 one-time',
    popular: false,
    valueOffer: true
  }
];

const Products = () => {
  useEffect(() => {
    const savedPosition = sessionStorage.getItem('productsScrollPosition');
    if (savedPosition) {
      window.scrollTo(0, parseInt(savedPosition));
      sessionStorage.removeItem('productsScrollPosition');
    }
  }, []);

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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                <span className="text-teal-400 text-sm font-medium">Full Product Suite</span>
              </div>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                  Our Complete Product Line
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Businesses everywhere want to implement AI solutions, but have no clue where to start. We take care of that. Take a look at our systems and see how they can work for you.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {products.map((product, index) => (
                <div
                  key={index}
                  className="group relative bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-8 hover:border-teal-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
                >
                  {product.popular && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="px-4 py-1 bg-teal-500 text-black text-sm font-bold rounded-full">
                        MOST POPULAR
                      </div>
                    </div>
                  )}
                  {product.comingSoon && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="px-4 py-1 bg-orange-500 text-black text-sm font-bold rounded-full">
                        COMING SOON
                      </div>
                    </div>
                  )}
                  {product.bestFor && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="px-4 py-1 bg-teal-500 text-black text-sm font-bold rounded-full">
                        BEST FOR {product.bestFor.toUpperCase()}
                      </div>
                    </div>
                  )}
                  {product.valueOffer && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                      <div className="px-4 py-1 bg-green-500 text-black text-sm font-bold rounded-full">
                        VALUE OFFER
                      </div>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

                  <div className="relative z-10">
                    <div className="w-16 h-16 bg-teal-500/10 border border-teal-500/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors duration-300">
                      <product.icon className="w-8 h-8 text-teal-400" />
                    </div>

                    <h3 className="text-2xl font-bold text-white mb-4">
                      {product.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mb-6">
                      <ul className="space-y-3">
                        {product.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3 text-sm text-gray-300">
                            <CheckCircle className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to={product.link}
                      onClick={() => sessionStorage.setItem('productsScrollPosition', window.scrollY.toString())}
                      className="w-full group/btn flex items-center justify-center gap-2 px-6 py-3 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/30 hover:border-teal-500/50 rounded-lg text-teal-400 font-semibold transition-all duration-300"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>

                  <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              ))}
            </div>

            <div className="bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-12 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                <Zap className="w-4 h-4 text-teal-400" />
                <span className="text-teal-400 text-sm font-medium">Custom Solutions Available</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-4">
                Need Something Unique?
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Every business is different. We specialize in creating custom AI solutions tailored to your specific needs and challenges. Let's discuss how we can help transform your operations.
              </p>
              <div className="flex justify-center">
                <Link to="/contact" className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-black font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-teal-500/50 hover:shadow-teal-500/70">
                  Get in Touch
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

export default Products;
