import React, { useState } from 'react';
import { Dumbbell, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';

// Custom inline SVG icons because social icons are not exported in some lucide-react versions
const Facebook = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const Instagram = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Youtube = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z"/>
    <polygon points="10 15 15 12 10 9"/>
  </svg>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 3000);
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-6 w-6 text-titanGold" />
              <span className="font-extrabold text-xl tracking-wider text-white">
                TITAN <span className="text-titanGold">FITNESS</span>
              </span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              We provide premium gym equipment, world-class personal training programs, and a dedicated fitness community to push your limits.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-lg text-white transition-colors duration-200 flex items-center justify-center">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-lg text-white transition-colors duration-200 flex items-center justify-center">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 bg-white/5 hover:bg-titanGold hover:text-black rounded-lg text-white transition-colors duration-200 flex items-center justify-center">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <a href="#home" onClick={(e) => scrollToSection(e, 'home')} className="hover:text-titanGold transition-colors duration-200">Home</a>
              </li>
              <li>
                <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-titanGold transition-colors duration-200">About Us</a>
              </li>
              <li>
                <a href="#services" onClick={(e) => scrollToSection(e, 'services')} className="hover:text-titanGold transition-colors duration-200">Services</a>
              </li>
              <li>
                <a href="#membership" onClick={(e) => scrollToSection(e, 'membership')} className="hover:text-titanGold transition-colors duration-200">Membership Plans</a>
              </li>
              <li>
                <a href="#trainers" onClick={(e) => scrollToSection(e, 'trainers')} className="hover:text-titanGold transition-colors duration-200">Trainers</a>
              </li>
              <li>
                <a href="#gallery" onClick={(e) => scrollToSection(e, 'gallery')} className="hover:text-titanGold transition-colors duration-200">Gallery</a>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 text-titanGold shrink-0 mt-1" />
                <span>PT Complex, Near Mahavir Circle, Gozariya, Mehasana, Gujarat</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-titanGold shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-titanGold shrink-0" />
                <span>support@titanfitness.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-bold text-white uppercase tracking-wider text-sm mb-4">Newsletter</h4>
            <p className="text-white/50 text-xs sm:text-sm mb-4 leading-relaxed">
              Subscribe to get the latest workouts, fitness nutrition articles, and promotional offers.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your Email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 pr-12 text-sm text-white placeholder-white/30 focus:border-titanGold focus:outline-none transition-colors duration-200"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-gradient-to-r from-titanGold to-titanOrange hover:opacity-90 rounded-lg text-black transition-opacity duration-200 flex items-center justify-center"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {subscribed && (
              <span className="block text-green-400 text-xs mt-2 animate-fade-in">
                Subscribed successfully! Thank you.
              </span>
            )}
          </div>

        </div>

        <hr className="border-white/5 my-8" />

        {/* Bottom Panel */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-white/40">
          <span>&copy; {new Date().getFullYear()} Titan Fitness Gym. All rights reserved.</span>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <a href="#" className="hover:text-titanGold transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-titanGold transition-colors duration-200">Terms of Use</a>
            <RouterLink to="/admin/dashboard" className="hover:text-titanGold transition-colors duration-200 font-semibold">Admin Panel</RouterLink>
          </div>
        </div>

      </div>
    </footer>
  );
}
