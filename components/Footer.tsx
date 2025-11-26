import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-sans font-bold tracking-[0.2em] text-charcoal mb-2">CHER</h2>
            <p className="text-xs font-serif text-gray-500 italic">Formerly Cher Anderson</p>
          </div>
          
          <div className="flex space-x-6">
            <a href="#" className="text-charcoal hover:text-gold transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-charcoal hover:text-gold transition-colors"><Facebook size={20} /></a>
            <a href="#" className="text-charcoal hover:text-gold transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 font-sans tracking-wider uppercase">
          <p>&copy; {new Date().getFullYear()} Cher Wildlife. All Rights Reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-charcoal">Privacy Policy</a>
            <a href="#" className="hover:text-charcoal">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};