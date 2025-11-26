import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-teal-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent mb-4">
              PsykIQ AI
            </h3>
            <p className="text-gray-400 mb-4 max-w-md">
              We help businesses transform their operations and upgrade processes to decrease workload. Our products are tailored to each client's needs and tuned to exceed expectations.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-gray-400 hover:text-teal-400 transition-colors">
                  How it works
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-teal-400 transition-colors">
                  Contact us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Location</h4>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin className="w-4 h-4 text-teal-400" />
              Greenville, SC
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-teal-500/20">
          <div className="flex flex-col items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 PsykIQ AI. All rights reserved.
            </p>
            <img
              src="/PsykIQ logo 2.png"
              alt="PsykIQ Logo"
              className="h-12 object-contain"
            />
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-gray-400 hover:text-teal-400 text-sm transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
