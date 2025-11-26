import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Home from './pages/Home';
import Products from './pages/Products';
import HowItWorks from './pages/HowItWorks';
import Contact from './pages/Contact';
import CustomerSupportBots from './pages/CustomerSupportBots';
import LeadCaptureBot from './pages/LeadCaptureBot';
import AIReceptionist from './pages/AIReceptionist';
import AutomatedEmailOutreach from './pages/AutomatedEmailOutreach';
import ChatGPTMasterclass from './pages/ChatGPTMasterclass';
import CustomWebsiteCreation from './pages/CustomWebsiteCreation';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products/customer-support-bots" element={<CustomerSupportBots />} />
        <Route path="/products/lead-capture-bot" element={<LeadCaptureBot />} />
        <Route path="/products/ai-receptionist" element={<AIReceptionist />} />
        <Route path="/products/automated-email-outreach" element={<AutomatedEmailOutreach />} />
        <Route path="/products/chatgpt-masterclass" element={<ChatGPTMasterclass />} />
        <Route path="/products/custom-website-creation" element={<CustomWebsiteCreation />} />
      </Routes>
    </Router>
  );
}

export default App;
