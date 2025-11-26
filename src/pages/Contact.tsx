import { useState, FormEvent } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ScrollToTopButton from '../components/ScrollToTop';
import FloatingLogoAnimation from '../components/FloatingLogoAnimation';
import { supabase } from '../lib/supabase';

const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    businessWebsite: '',
    productInterest: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const products = [
    'AI Receptionist',
    'Lead Capture Bot',
    'Customer Support Bots',
    'Automated Email Outreach',
    'Custom Website Creation',
    'ChatGPT Masterclass',
    'Custom Build'
  ];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    try {
      const { error: submitError } = await supabase
        .from('contact_submissions')
        .insert([
          {
            first_name: formData.firstName,
            last_name: formData.lastName,
            email: formData.email,
            phone_number: formData.phoneNumber,
            business_website: formData.businessWebsite,
            product_interest: formData.productInterest,
            message: formData.message || null
          }
        ]);

      if (submitError) throw submitError;

      setIsSubmitted(true);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phoneNumber: '',
        businessWebsite: '',
        productInterest: '',
        message: ''
      });
    } catch (err) {
      setError('Something went wrong. Please try again.');
      console.error('Error submitting form:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <FloatingLogoAnimation />
      <Header />

      <div className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
                Contact Us
              </span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Ready to transform your business with AI? Fill out the form below and we'll get back to you shortly.
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-teal-500/20 rounded-2xl p-8 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-300 mb-2">
                    First Name *
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors"
                    placeholder="John"
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-300 mb-2">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="businessWebsite" className="block text-sm font-medium text-gray-300 mb-2">
                  Business Website URL or Name *
                </label>
                <input
                  type="text"
                  id="businessWebsite"
                  name="businessWebsite"
                  value={formData.businessWebsite}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors"
                  placeholder="www.example.com or Business Name"
                />
              </div>

              <div>
                <label htmlFor="productInterest" className="block text-sm font-medium text-gray-300 mb-2">
                  Product Interest *
                </label>
                <select
                  id="productInterest"
                  name="productInterest"
                  value={formData.productInterest}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white transition-colors"
                >
                  <option value="">Select a product</option>
                  {products.map((product) => (
                    <option key={product} value={product}>
                      {product}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  What specific problems are you trying to solve?
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-black border border-teal-500/30 rounded-lg focus:outline-none focus:border-teal-500 text-white placeholder-gray-500 transition-colors resize-none"
                  placeholder="Tell us more about your needs..."
                />
              </div>

              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
                  <p className="text-red-400 text-sm">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white px-8 py-4 rounded-lg font-semibold hover:from-teal-600 hover:to-cyan-600 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  'Submitting...'
                ) : (
                  <>
                    Submit
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {isSubmitted && (
              <div className="mt-8 p-6 bg-teal-500/10 border border-teal-500/30 rounded-lg animate-fade-in">
                <div className="flex items-center gap-3 mb-2">
                  <CheckCircle2 className="w-6 h-6 text-teal-400" />
                  <h3 className="text-xl font-semibold text-teal-400">Thank You!</h3>
                </div>
                <p className="text-gray-300">
                  We've received your message and will get back to you as soon as possible. We're excited to help transform your business with AI!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Contact;
