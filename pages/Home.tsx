import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ARTWORKS } from '../constants';
import { ArtworkCard } from '../components/ArtworkCard';

export const Home: React.FC = () => {
  const featuredWorks = ARTWORKS.slice(0, 3);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden">
        {/* Simulated Video Background */}
        <div className="absolute inset-0 bg-gray-900">
          <img 
            src="https://images.unsplash.com/photo-1549366021-9f761d450615?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white z-10 text-center px-4">
          <h1 className="text-6xl md:text-8xl font-sans font-bold tracking-[0.2em] mb-6">CHER</h1>
          <p className="text-sm md:text-base font-sans tracking-widest uppercase mb-12 max-w-lg">
            Wildlife & Conservation
          </p>
          <Link 
            to="/works" 
            className="border border-white/50 bg-white/10 backdrop-blur-sm px-8 py-3 text-xs font-sans tracking-widest hover:bg-white hover:text-charcoal transition-all duration-300"
          >
            ENTER STUDIO
          </Link>
        </div>
      </section>

      {/* Narrative Block */}
      <section className="min-h-[80vh] flex flex-col md:flex-row">
        <div className="md:w-1/2 bg-charcoal text-white flex items-center justify-center p-12 md:p-24">
          <div className="max-w-md">
            <h2 className="text-4xl font-serif italic mb-8 text-gold">"The wild is not just seen; it is felt."</h2>
            <p className="font-sans font-light leading-relaxed text-gray-300 mb-8">
              To paint a tiger is to understand the silence of the jungle. To paint a wolf is to know the bite of the arctic wind. 
              My work is not about replication, but about capturing the breath, the texture, and the spirit of the natural world.
            </p>
            <Link to="/studio" className="text-xs font-bold tracking-widest border-b border-gold pb-1 hover:text-gold transition-colors inline-flex items-center">
              READ THE MANIFESTO <ArrowRight size={14} className="ml-2"/>
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 h-[50vh] md:h-auto bg-gray-200">
          <img 
            src="https://images.unsplash.com/photo-1528564254483-e021a0077227?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
            alt="Cher in the field" 
            className="w-full h-full object-cover grayscale"
          />
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-24 px-6 md:px-12 bg-alabaster">
        <div className="container mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-gold text-xs font-bold tracking-widest uppercase block mb-2">Selected Works</span>
              <h3 className="text-3xl font-sans font-medium text-charcoal">From the Easel</h3>
            </div>
            <Link to="/works" className="hidden md:flex items-center text-xs font-bold tracking-widest hover:text-gold transition-colors">
              VIEW ALL WORKS <ArrowRight size={14} className="ml-2"/>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredWorks.map(artwork => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
          
          <div className="mt-12 md:hidden text-center">
             <Link to="/works" className="inline-flex items-center text-xs font-bold tracking-widest hover:text-gold transition-colors">
              VIEW ALL WORKS <ArrowRight size={14} className="ml-2"/>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};