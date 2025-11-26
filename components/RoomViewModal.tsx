import React from 'react';
import { X, Smartphone } from 'lucide-react';

interface RoomViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
}

export const RoomViewModal: React.FC<RoomViewModalProps> = ({ isOpen, onClose, imageSrc }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="bg-white w-full max-w-4xl h-[80vh] relative flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h3 className="font-sans font-bold tracking-widest text-sm text-charcoal">VIEW IN ROOM</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-black">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 relative bg-gray-200 overflow-hidden flex items-center justify-center">
          {/* Simulated Living Room Background */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-80"
            style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80)' }}
          ></div>
          
          {/* Artwork Overlay with Shadow */}
          <div className="relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform scale-75 md:scale-100">
            <img src={imageSrc} alt="Artwork on wall" className="max-h-[400px] border-[10px] border-white" />
          </div>

          <div className="absolute bottom-8 text-center w-full">
            <button className="bg-charcoal text-white px-6 py-3 rounded-full flex items-center justify-center mx-auto hover:bg-black transition-colors shadow-lg">
              <Smartphone size={18} className="mr-2" />
              Use AR on Mobile
            </button>
            <p className="text-white text-xs mt-2 text-shadow drop-shadow-md">Point your camera at your wall to visualize.</p>
          </div>
        </div>
      </div>
    </div>
  );
};