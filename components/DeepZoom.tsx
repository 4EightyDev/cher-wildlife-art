import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, Maximize } from 'lucide-react';

interface DeepZoomProps {
  imageSrc: string;
  altText: string;
  isTextureMode?: boolean;
}

export const DeepZoom: React.FC<DeepZoomProps> = ({ imageSrc, altText, isTextureMode = false }) => {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleZoomIn = () => setScale(prev => Math.min(prev * 1.5, 4));
  const handleZoomOut = () => setScale(prev => Math.max(prev / 1.5, 1));
  const handleReset = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (scale > 1) {
      setIsDragging(true);
      setStartPos({ x: e.clientX - position.x, y: e.clientY - position.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && scale > 1) {
      setPosition({
        x: e.clientX - startPos.x,
        y: e.clientY - startPos.y
      });
    }
  };

  const handleMouseUp = () => setIsDragging(false);

  // Reset position if we zoom out to 1
  useEffect(() => {
    if (scale === 1) setPosition({ x: 0, y: 0 });
  }, [scale]);

  return (
    <div 
      className={`relative w-full h-[600px] bg-gray-50 overflow-hidden cursor-${scale > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default'}`}
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <img
        src={imageSrc}
        alt={altText}
        className={`w-full h-full object-contain transition-transform duration-100 ease-out origin-center select-none ${isTextureMode ? 'grayscale contrast-125 brightness-90' : ''}`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
        }}
        draggable={false}
      />
      
      {/* Controls */}
      <div className="absolute bottom-6 right-6 flex space-x-2 bg-white/80 backdrop-blur-sm p-2 shadow-sm rounded-sm">
        <button onClick={handleZoomOut} className="p-2 hover:bg-gray-100 rounded-sm text-charcoal" disabled={scale === 1}>
          <ZoomOut size={20} />
        </button>
        <button onClick={handleReset} className="p-2 hover:bg-gray-100 rounded-sm text-charcoal">
          <Maximize size={20} />
        </button>
        <button onClick={handleZoomIn} className="p-2 hover:bg-gray-100 rounded-sm text-charcoal" disabled={scale >= 4}>
          <ZoomIn size={20} />
        </button>
      </div>

      {isTextureMode && (
         <div className="absolute top-6 left-6 bg-black/70 text-white text-xs font-sans tracking-widest px-3 py-1 backdrop-blur-sm">
           RAKING LIGHT VIEW
         </div>
      )}
    </div>
  );
};