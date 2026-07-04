import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ChevronUp } from 'lucide-react';

// Public Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Membership from './components/Membership';
import Trainers from './components/Trainers';
import BMICalculator from './components/BMICalculator';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import JoinModal from './components/JoinModal';

// CRM Admin Components
import Login from './components/Login';
import Dashboard from './components/Dashboard';

// Main Public Landing Page Layout
function PublicGymWebsite() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('Pro');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openJoinModal = (planName = 'Pro') => {
    setSelectedPlan(planName);
    setModalOpen(true);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-titanDark text-white">
      {/* Navigation */}
      <Navbar onJoinClick={() => openJoinModal('Pro')} />

      {/* Sections */}
      <Hero 
        onJoinClick={() => openJoinModal('Pro')} 
        onTrialClick={() => openJoinModal('Free Trial')} 
      />
      <About />
      <Services />
      <Membership onJoinClick={openJoinModal} />
      <Trainers />
      <BMICalculator />
      <Gallery />
      <Testimonials />
      <FAQ />
      <Contact />
      
      {/* Footer */}
      <Footer />

      {/* Join Membership Modal */}
      <JoinModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultPlan={selectedPlan} 
      />

      {/* Back to Top Floating CTA */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 p-3.5 rounded-full bg-gradient-to-r from-titanGold to-titanOrange text-black shadow-lg hover:scale-110 transition-all duration-300 hover:shadow-orange-glow z-40 ${
          showScrollTop ? 'fade-in' : 'fade-out'
        }`}
        title="Back to Top"
      >
        <ChevronUp className="h-5 w-5 stroke-[3px]" />
      </button>
    </div>
  );
}

// Protected Route Guard
function ProtectedRoute({ children }) {
  const token = localStorage.getItem('token');
  return token ? children : <Navigate to="/admin/login" replace />;
}

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Gym Landing Page */}
        <Route path="/" element={<PublicGymWebsite />} />
        
        {/* Admin CRM Auth Routes */}
        <Route path="/admin/login" element={<Login />} />
        
        {/* Protected Dashboard Route */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />

        {/* Fallback to home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
