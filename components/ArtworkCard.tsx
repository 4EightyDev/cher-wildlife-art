import React from 'react';
import { Link } from 'react-router-dom';
import { Artwork } from '../types';

interface ArtworkCardProps {
  artwork: Artwork;
}

export const ArtworkCard: React.FC<ArtworkCardProps> = ({ artwork }) => {
  return (
    <Link to={`/works/${artwork.id}`} className="block group relative mb-8 break-inside-avoid">
      <div className="relative overflow-hidden bg-gray-100">
        <img
          src={artwork.images.main}
          alt={`${artwork.title} - ${artwork.medium} by Cher Wildlife`}
          className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
          <h3 className="font-sans font-medium text-lg tracking-widest text-charcoal mb-2">
            {artwork.title.toUpperCase()}
          </h3>
          <p className="font-serif text-sm italic text-gray-600 mb-4">{artwork.dimensions}</p>
          <span className="inline-block px-6 py-2 border border-charcoal text-xs font-sans tracking-widest hover:bg-charcoal hover:text-white transition-colors">
            VIEW DETAILS
          </span>
        </div>

        {/* Sold Indicator */}
        {artwork.status === 'Sold' && (
          <div className="absolute bottom-4 right-4 w-3 h-3 rounded-full bg-red-700 shadow-sm z-10" title="Sold" />
        )}
      </div>
    </Link>
  );
};