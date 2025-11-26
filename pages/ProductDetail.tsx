import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ARTWORKS } from '../constants';
import { DeepZoom } from '../components/DeepZoom';
import { RoomViewModal } from '../components/RoomViewModal';
import { ChevronDown, ChevronUp, ArrowLeft, Box, Shield, Info } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const artwork = ARTWORKS.find(a => a.id === id);
  const [activeView, setActiveView] = useState<'main' | 'eye' | 'texture' | 'framed'>('main');
  const [isAROpen, setIsAROpen] = useState(false);
  const [accordions, setAccordions] = useState({ story: true, conservation: false, shipping: false });

  if (!artwork) return <div className="pt-32 text-center">Artwork not found</div>;

  const toggleAccordion = (key: keyof typeof accordions) => {
    setAccordions(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getActiveImage = () => {
    switch (activeView) {
      case 'eye': return artwork.images.detailEye;
      case 'texture': return artwork.images.texture;
      case 'framed': return artwork.images.framed;
      default: return artwork.images.main;
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-alabaster">
      <RoomViewModal isOpen={isAROpen} onClose={() => setIsAROpen(false)} imageSrc={artwork.images.main} />
      
      <div className="container mx-auto px-6 mb-8">
        <Link to="/works" className="text-xs font-sans text-gray-500 hover:text-charcoal flex items-center mb-6">
          <ArrowLeft size={14} className="mr-1" /> BACK TO GALLERY
        </Link>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column: Visuals (60%) */}
          <div className="lg:w-3/5">
            <DeepZoom 
              imageSrc={getActiveImage()} 
              altText={artwork.title} 
              isTextureMode={activeView === 'texture'}
            />
            
            {/* Thumbnail Strip */}
            <div className="flex space-x-4 mt-6 overflow-x-auto pb-2">
              {[
                { id: 'main', src: artwork.images.main, label: 'FULL VIEW' },
                { id: 'eye', src: artwork.images.detailEye, label: 'DETAIL' },
                { id: 'texture', src: artwork.images.texture, label: 'TEXTURE' },
                { id: 'framed', src: artwork.images.framed, label: 'FRAMED' },
              ].map((thumb) => (
                <button
                  key={thumb.id}
                  onClick={() => setActiveView(thumb.id as any)}
                  className={`flex-shrink-0 relative w-24 h-24 border-2 transition-all ${
                    activeView === thumb.id ? 'border-gold' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={thumb.src} alt={thumb.label} className={`w-full h-full object-cover ${thumb.id === 'texture' ? 'grayscale' : ''}`} />
                  <span className="absolute bottom-0 left-0 right-0 bg-black/60 text-white text-[8px] py-1 text-center font-sans tracking-widest">
                    {thumb.label}
                  </span>
                </button>
              ))}
               <button
                  onClick={() => setIsAROpen(true)}
                  className="flex-shrink-0 w-24 h-24 border-2 border-gray-200 flex flex-col items-center justify-center text-gray-500 hover:text-charcoal hover:border-charcoal transition-all"
                >
                  <Box size={24} className="mb-1" />
                  <span className="text-[9px] font-sans tracking-widest text-center px-1">VIEW IN ROOM</span>
                </button>
            </div>
          </div>

          {/* Right Column: Data & Commerce (40%) */}
          <div className="lg:w-2/5">
            <div className="border-b border-gray-200 pb-6 mb-6">
              <h1 className="text-4xl font-sans font-bold tracking-widest text-charcoal mb-2 uppercase">
                {artwork.title}
              </h1>
              <p className="text-lg font-serif italic text-gray-600 mb-4">{artwork.year}, {artwork.medium}</p>
              <div className="flex justify-between items-center">
                <p className="text-sm font-sans tracking-wide text-gray-500">{artwork.dimensions}</p>
                {artwork.status === 'Available' ? (
                   <p className="text-xl font-medium text-charcoal">
                     {artwork.price ? `$${artwork.price.toLocaleString()}` : 'Inquire for Price'}
                   </p>
                ) : (
                  <span className="px-3 py-1 bg-gray-200 text-gray-500 text-xs font-bold uppercase tracking-widest rounded-sm">
                    {artwork.status === 'Sold' ? 'Sold' : 'Print Only'}
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 mb-8">
              {artwork.status === 'Available' && (
                <button className="w-full bg-charcoal text-white py-4 text-xs font-bold tracking-[0.2em] hover:bg-black transition-colors">
                  ACQUIRE ORIGINAL
                </button>
              )}
              <button 
                onClick={() => setIsAROpen(true)}
                className="w-full border border-charcoal text-charcoal py-4 text-xs font-bold tracking-[0.2em] hover:bg-gray-50 transition-colors"
              >
                VIEW IN ROOM (AR)
              </button>
              <Link to="/prints" className="block text-center w-full text-gold py-2 text-xs font-bold tracking-widest hover:text-gold-hover transition-colors">
                PURCHASE PRINT REPRODUCTION
              </Link>
            </div>

            {/* Accordions */}
            <div className="border-t border-gray-200">
              {/* Story */}
              <div className="border-b border-gray-200">
                <button 
                  onClick={() => toggleAccordion('story')}
                  className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
                >
                  <span className="text-xs font-bold tracking-widest uppercase text-charcoal">The Story</span>
                  {accordions.story ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${accordions.story ? 'max-h-96 pb-6' : 'max-h-0'}`}>
                  <p className="text-sm font-serif leading-relaxed text-gray-600">
                    {artwork.story}
                  </p>
                </div>
              </div>

              {/* Conservation */}
              <div className="border-b border-gray-200">
                <button 
                   onClick={() => toggleAccordion('conservation')}
                  className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
                >
                  <span className="text-xs font-bold tracking-widest uppercase text-charcoal flex items-center">
                    <Shield size={14} className="mr-2" /> Conservation Impact
                  </span>
                  {accordions.conservation ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${accordions.conservation ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                  <p className="text-sm font-sans text-gray-600">
                    5% of the proceeds from this sale are donated directly to the World Wildlife Fund to support habitat preservation for the {artwork.category}.
                  </p>
                </div>
              </div>

               {/* Shipping */}
              <div className="border-b border-gray-200">
                <button 
                   onClick={() => toggleAccordion('shipping')}
                  className="w-full py-4 flex justify-between items-center text-left focus:outline-none"
                >
                   <span className="text-xs font-bold tracking-widest uppercase text-charcoal flex items-center">
                    <Info size={14} className="mr-2" /> Shipping & Crating
                  </span>
                  {accordions.shipping ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${accordions.shipping ? 'max-h-40 pb-6' : 'max-h-0'}`}>
                  <p className="text-sm font-sans text-gray-600">
                    Shipped in a custom-built museum-grade wooden crate via specialized art courier. Fully insured global shipping included for originals over $5,000.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};