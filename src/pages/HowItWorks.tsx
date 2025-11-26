import { MessageCircle, Calendar, Wrench, Rocket, HeadphonesIcon, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';

const steps = [
  {
    number: 1,
    icon: MessageCircle,
    title: 'Initial Contact',
    description: 'Reach out to us through the form on our website, select an option from the dropdown, and leave a message if you feel the need.',
    details: [
      'Quick response within 24 hours',
      'No pressure, just conversation',
      'We listen to understand your needs'
    ],
    color: 'teal'
  },
  {
    number: 2,
    icon: Calendar,
    title: 'Discovery Call',
    description: 'We schedule a consultation to dive deep into your specific requirements and explore solutions.',
    details: [
      'Discuss your business objectives',
      'Identify pain points and opportunities',
      'Outline potential AI solutions',
      'Answer all your questions'
    ],
    color: 'teal'
  },
  {
    number: 3,
    icon: Wrench,
    title: 'Development & Testing',
    description: 'Our team builds a custom solution tailored to your needs and creates a test demo for your evaluation.',
    details: [
      'Custom development based on your specs',
      'Regular progress updates',
      'Interactive test demo for feedback',
      'Refinements based on your input'
    ],
    color: 'teal'
  },
  {
    number: 4,
    icon: Rocket,
    title: 'Implementation',
    description: 'We deploy your solution and guide you through a seamless integration process.',
    details: [
      'Smooth integration with existing systems',
      'Comprehensive training for your team',
      'Step-by-step onboarding support',
      'Documentation and resources'
    ],
    color: 'teal'
  },
  {
    number: 5,
    icon: HeadphonesIcon,
    title: 'Follow-up & Support',
    description: 'Enjoy ongoing support, system monitoring, and continuous optimization for peak performance.',
    details: [
      '24/7 technical support',
      'Performance monitoring and analytics',
      'Regular optimization updates',
      'Proactive issue resolution'
    ],
    color: 'teal'
  }
];

const HowItWorks = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <FloatingLogoAnimation />
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <div className="absolute inset-0 bg-gradient-to-b from-teal-500/10 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-teal-500/5 via-transparent to-transparent"></div>
        </div>

        <Header />

        <div className="relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center mb-20">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-6">
                <span className="text-teal-400 text-sm font-medium">Our Process</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                How It Works
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
                A transparent, systematic approach to transforming your business with AI. From first contact to ongoing support, we're with you every step of the way.
              </p>
            </div>

            <div className="relative max-w-5xl mx-auto">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500/50 via-teal-500/30 to-transparent hidden md:block"></div>

              <div className="space-y-16">
                {steps.map((step, index) => (
                  <div key={step.number} className="relative">
                    <div className="flex flex-col md:flex-row gap-8 items-start">
                      <div className="flex-shrink-0 relative z-10">
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-lg shadow-teal-500/50 border border-teal-400/30">
                          <span className="text-2xl font-bold text-black">{step.number}</span>
                        </div>
                      </div>

                      <div className="flex-1 bg-gradient-to-br from-gray-900/50 to-gray-900/30 border border-teal-500/20 rounded-2xl p-8 hover:border-teal-500/40 transition-all duration-300 group">
                        <div className="flex items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-teal-500/10 border border-teal-500/30 rounded-xl flex items-center justify-center group-hover:bg-teal-500/20 transition-colors duration-300">
                            <step.icon className="w-6 h-6 text-teal-400" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{step.description}</p>
                          </div>
                        </div>

                        <div className="mt-6 pl-16">
                          <ul className="space-y-3">
                            {step.details.map((detail, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-gray-300">
                                <ChevronRight className="w-5 h-5 text-teal-400 flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {index < steps.length - 1 && (
                      <div className="hidden md:flex justify-center my-8 ml-8">
                        <div className="w-px h-12 bg-gradient-to-b from-teal-500/30 to-transparent"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-24 bg-gradient-to-r from-teal-500/10 via-teal-500/20 to-teal-500/10 border border-teal-500/30 rounded-2xl p-12 text-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                Take the first step today. Reach out for a no-pressure conversation about how AI can transform your business.
              </p>
              <Link to="/contact" className="px-8 py-4 bg-teal-500 hover:bg-teal-600 text-black font-semibold rounded-lg transition-all duration-300 shadow-lg shadow-teal-500/50 hover:shadow-teal-500/70">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default HowItWorks;
