import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'WORKS', path: '/works' },
    { name: 'STUDIO', path: '/studio' },
    { name: 'ACQUIRE', path: '/works' }, // Links to works for now, or could be a specific shop page
    { name: 'PRINTS', path: '/prints' }, // Placeholder
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-alabaster/95 backdrop-blur-sm shadow-sm py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="group">
          <h1 className="text-3xl font-sans font-bold tracking-[0.2em] text-charcoal">
            CHER
          </h1>
          {/* Tagline only on Home or when not scrolled */}
          <div className={`overflow-hidden transition-all duration-300 ${scrolled ? 'max-h-0 opacity-0' : 'max-h-10 opacity-100'}`}>
             <p className="text-[10px] font-sans tracking-widest text-charcoal/60 mt-1 uppercase">
              Wildlife & Conservation
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-xs font-sans font-medium tracking-widest text-charcoal hover:text-gold transition-colors duration-200"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-charcoal focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-alabaster border-t border-gray-100 shadow-lg py-8 px-6 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-sm font-sans font-medium tracking-widest text-charcoal"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
};
