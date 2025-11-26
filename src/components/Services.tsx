import { Bot, Workflow, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Bot,
    title: 'Customer Support Bots',
    description: 'Intelligent AI chatbots that handle customer inquiries 24/7, reducing response time and increasing satisfaction.',
    features: ['Natural language processing', 'Fast, realistic response times', 'Precise answers without confusing language', 'Analytics Dashboard'],
    link: '/products/customer-support-bots'
  },
  {
    icon: Workflow,
    title: 'Lead Capture & Qualification Bot',
    description: 'A customer-facing bot that collects a lead\'s information and walks them through a qualifying process, then sends their info to an easy-to-use database.',
    features: ['CRM integration', 'Bases qualifiers on your specifications', 'Lead pipeline automation', 'Can be combined with other bots'],
    link: '/products/lead-capture-bot'
  },
  {
    icon: Phone,
    title: 'AI Receptionist',
    description: 'Human-like AI voice agent that takes inbound calls with the ability to answer common questions, handle appointment setting, and collect customer contact information.',
    features: ['Natural conversations', 'Appointment scheduling', '24/7 Uptime', 'Multiple voice options'],
    link: '/products/ai-receptionist'
  }
];

const Services = () => {
  return (
    <div className="py-24 bg-gradient-to-b from-black via-teal-950/5 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
            <span className="text-teal-400 text-sm font-medium">Our Services</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
              What our systems can do for you
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Transform your business operations with tools like these customized for your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-b from-teal-500/5 to-transparent border border-teal-500/20 rounded-2xl p-8 hover:border-teal-500/50 transition-all duration-300 hover:transform hover:-translate-y-2"
            >
              <div className="absolute inset-0 bg-teal-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-teal-500/10 border border-teal-500/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-teal-500/20 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-teal-400" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-4">
                  {service.title}
                </h3>
                <p className="text-gray-400 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <ul className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-300">
                      <div className="w-1.5 h-1.5 bg-teal-400 rounded-full flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link to={service.link} className="group/btn flex items-center gap-2 text-teal-400 font-semibold hover:text-teal-300 transition-colors">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-block bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              See Our Most Powerful Systems and Solutions
            </h3>
            <p className="text-gray-300 text-lg font-semibold mb-8 max-w-2xl mx-auto">
              These are just a taste of our systems, see our full product page where we offer full sales outreach systems, website creation, and more.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link to="/products" className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-black font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-teal-500/50 hover:shadow-teal-500/70">
                Show Me More
              </Link>
              <span className="text-white font-bold text-lg">OR</span>
              <Link to="/contact" className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-black font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-teal-500/50 hover:shadow-teal-500/70">
                Contact Now
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
