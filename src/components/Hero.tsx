import { useState, useEffect } from 'react';
import { ChevronRight, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from './Header';

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const phrases = ['24/7 Runtime', 'Hands-Off Systems', 'Higher profits in less time'];

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % phrases.length;
      const fullText = phrases[i];

      setText(
        isDeleting
          ? fullText.substring(0, text.length - 1)
          : fullText.substring(0, text.length + 1)
      );

      setTypingSpeed(isDeleting ? 75 : 150);

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <div className="relative min-h-screen flex flex-col overflow-hidden">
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

      <div className="relative z-10 flex-1 flex items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <div>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/30 rounded-full mb-8">
            <Zap className="w-4 h-4 text-teal-400" />
            <span className="text-teal-400 text-sm font-medium">AI-Powered Automation</span>
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-white via-teal-200 to-white bg-clip-text text-transparent">
              PsykIQ
            </span>
          </h1>

          <div className="h-20 mb-8">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-teal-400">
              {text}
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <p className="text-lg sm:text-xl text-gray-400 max-w-3xl mx-auto mb-12 leading-relaxed">
            Increase profitability, save time, and get more customers with systems that work around the clock. No sick days, 24/7 uptime, with fraction of the employee cost.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/products" className="group px-8 py-4 bg-transparent border-2 border-teal-400 hover:bg-teal-500/10 text-teal-400 font-semibold rounded-lg transition-all duration-300 flex items-center gap-2">
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </div>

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

export default Hero;
