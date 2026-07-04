import React, { useState, useEffect } from 'react';
import { Menu, X, Dumbbell } from 'lucide-react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';

export default function Navbar({ onJoinClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isAdminPage = location.pathname.startsWith('/admin');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.querySelector(href);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled || isOpen ? 'glass-nav py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <RouterLink to="/" className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-titanGold animate-pulse" />
            <span className="font-extrabold text-2xl tracking-wider text-white">
              TITAN <span className="text-titanGold">FITNESS</span>
            </span>
          </RouterLink>

          {/* Desktop Menu */}
          {!isAdminPage && (
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-white hover:text-titanGold font-medium transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
          )}

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isAdminPage ? (
              <RouterLink
                to="/"
                className="px-5 py-2.5 rounded-full border border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-200"
              >
                Back to Site
              </RouterLink>
            ) : (
              <>
                <RouterLink
                  to="/admin/dashboard"
                  className="text-white/70 hover:text-titanGold font-semibold text-sm transition-colors duration-200 mr-2"
                >
                  Admin CRM
                </RouterLink>
                <button
                  onClick={onJoinClick}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-titanGold to-titanOrange text-black font-bold text-sm tracking-wide shadow-gold-glow hover:shadow-orange-glow hover:scale-105 transition-all duration-300"
                >
                  JOIN NOW
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger menu button */}
          <div className="md:hidden flex items-center space-x-4">
            {!isAdminPage && (
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white hover:text-titanGold focus:outline-none"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && !isAdminPage && (
        <div className="md:hidden glass-nav absolute top-full left-0 w-full px-4 pt-2 pb-6 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="block text-white hover:text-titanGold text-lg font-medium py-2 px-3 rounded-lg hover:bg-white/5 transition-all duration-200"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-4 flex flex-col space-y-3 px-3">
            <RouterLink
              to="/admin/dashboard"
              className="text-center py-2.5 text-white/70 hover:text-titanGold font-semibold border border-white/15 rounded-full text-sm"
              onClick={() => setIsOpen(false)}
            >
              Admin CRM
            </RouterLink>
            <button
              onClick={() => {
                setIsOpen(false);
                onJoinClick();
              }}
              className="w-full py-3 rounded-full bg-gradient-to-r from-titanGold to-titanOrange text-black font-bold text-sm shadow-gold-glow"
            >
              JOIN NOW
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
