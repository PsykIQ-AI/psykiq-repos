import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();

  return (
    <header className="relative z-20 bg-black border-b border-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link to="/" className="relative z-10 flex items-center gap-6 flex-1">
          <img
            src="/PsykIQ logo 2.png"
            alt="PsykIQ Logo"
            className="h-16 w-auto object-contain"
          />
          <div className="text-2xl font-bold">
            <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">PsykIQ</span>
            {' '}
            <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">AI</span>
          </div>
        </Link>
        <nav className="relative z-0 flex gap-8">
          <Link
            to="/"
            className={`relative ${location.pathname === '/' ? 'text-teal-400' : 'text-gray-400 hover:text-teal-400'} transition-colors font-medium group`}
          >
            <span className="absolute -inset-2 bg-teal-500 rounded-lg opacity-0 blur-lg group-hover:opacity-40 transition-opacity duration-300 group-hover:animate-pulse"></span>
            <span className="relative">Home</span>
          </Link>
          <Link
            to="/products"
            className={`relative ${location.pathname === '/products' ? 'text-teal-400' : 'text-gray-400 hover:text-teal-400'} transition-colors font-medium group`}
          >
            <span className="absolute -inset-2 bg-teal-500 rounded-lg opacity-0 blur-lg group-hover:opacity-40 transition-opacity duration-300 group-hover:animate-pulse"></span>
            <span className="relative">Products</span>
          </Link>
          <Link
            to="/how-it-works"
            className={`relative ${location.pathname === '/how-it-works' ? 'text-teal-400' : 'text-gray-400 hover:text-teal-400'} transition-colors font-medium group`}
          >
            <span className="absolute -inset-2 bg-teal-500 rounded-lg opacity-0 blur-lg group-hover:opacity-40 transition-opacity duration-300 group-hover:animate-pulse"></span>
            <span className="relative">How it works</span>
          </Link>
          <Link
            to="/contact"
            className={`relative ${location.pathname === '/contact' ? 'text-teal-400' : 'text-gray-400 hover:text-teal-400'} transition-colors font-medium group`}
          >
            <span className="absolute -inset-2 bg-teal-500 rounded-lg opacity-0 blur-lg group-hover:opacity-40 transition-opacity duration-300 group-hover:animate-pulse"></span>
            <span className="relative">Contact us</span>
          </Link>
        </nav>
      </div>
      <div className="h-1 bg-gradient-to-r from-teal-500/50 via-teal-400 to-transparent"></div>
    </header>
  );
};

export default Header;
