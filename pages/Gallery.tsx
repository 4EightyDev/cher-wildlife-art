import React, { useState, useMemo } from 'react';
import { ARTWORKS } from '../constants';
import { ArtworkCard } from '../components/ArtworkCard';
import { FilterState, Category, Biome, Status } from '../types';
import { Filter } from 'lucide-react';

const FilterButton: React.FC<{ label: string, active: boolean, onClick: () => void }> = ({ label, active, onClick }) => (
  <button 
    onClick={onClick}
    className={`px-4 py-2 text-xs font-sans tracking-widest transition-all ${
      active 
        ? 'bg-charcoal text-white' 
        : 'bg-transparent text-gray-500 hover:text-charcoal'
    }`}
  >
    {label}
  </button>
);

export const Gallery: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: 'All',
    biome: 'All',
    status: 'All',
  });
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const categories: Category[] = ['Big Cats', 'Ungulates', 'Aviary', 'Canines', 'Marine'];
  const biomes: Biome[] = ['African Savannah', 'North American Forest', 'Arctic', 'Rainforest', 'Marine'];

  const filteredArtworks = useMemo(() => {
    return ARTWORKS.filter(art => {
      const matchCat = filters.category === 'All' || art.category === filters.category;
      const matchBiome = filters.biome === 'All' || art.biome === filters.biome;
      const matchStatus = filters.status === 'All' || 
                          (filters.status === 'Available' && art.status === 'Available') ||
                          (filters.status === 'Sold' && art.status === 'Sold');
      return matchCat && matchBiome && matchStatus;
    });
  }, [filters]);

  return (
    <div className="pt-24 min-h-screen bg-alabaster">
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-sans font-bold tracking-[0.2em] mb-12 text-center text-charcoal">
          THE COLLECTION
        </h1>

        {/* Sticky Filter Bar */}
        <div className="sticky top-20 z-30 bg-alabaster/95 backdrop-blur-sm border-b border-gray-200 py-4 mb-12 transition-all">
          <div className="flex flex-col md:flex-row justify-between md:items-center space-y-4 md:space-y-0">
            
            {/* Desktop Filters */}
            <div className="hidden md:flex space-x-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
              <FilterButton label="ALL" active={filters.category === 'All'} onClick={() => setFilters({ ...filters, category: 'All' })} />
              {categories.map(c => (
                <FilterButton 
                  key={c} 
                  label={c.toUpperCase()} 
                  active={filters.category === c} 
                  onClick={() => setFilters({ ...filters, category: c })} 
                />
              ))}
            </div>

            <div className="hidden md:flex items-center space-x-6">
              <select 
                className="bg-transparent border-none text-xs font-sans tracking-widest text-charcoal focus:ring-0 cursor-pointer"
                value={filters.biome}
                onChange={(e) => setFilters({...filters, biome: e.target.value as Biome | 'All'})}
              >
                <option value="All">ALL BIOMES</option>
                {biomes.map(b => <option key={b} value={b}>{b.toUpperCase()}</option>)}
              </select>
              
               <select 
                className="bg-transparent border-none text-xs font-sans tracking-widest text-charcoal focus:ring-0 cursor-pointer"
                value={filters.status}
                onChange={(e) => setFilters({...filters, status: e.target.value as Status | 'All'})}
              >
                <option value="All">ALL STATUS</option>
                <option value="Available">AVAILABLE</option>
                <option value="Sold">ARCHIVE (SOLD)</option>
              </select>
            </div>

            {/* Mobile Filter Toggle */}
            <button 
              className="md:hidden flex items-center justify-center w-full py-2 border border-charcoal text-xs font-sans tracking-widest"
              onClick={() => setShowMobileFilters(!showMobileFilters)}
            >
              <Filter size={14} className="mr-2"/> FILTERS
            </button>
          </div>

          {/* Mobile Filter Drawer */}
          {showMobileFilters && (
            <div className="md:hidden pt-4 pb-2 border-t border-gray-100 mt-4 space-y-4">
               <div>
                <p className="text-[10px] font-bold uppercase mb-2">Subject</p>
                <div className="flex flex-wrap gap-2">
                   <FilterButton label="ALL" active={filters.category === 'All'} onClick={() => setFilters({ ...filters, category: 'All' })} />
                   {categories.map(c => (
                    <FilterButton key={c} label={c} active={filters.category === c} onClick={() => setFilters({ ...filters, category: c })} />
                  ))}
                </div>
               </div>
            </div>
          )}
        </div>

        {/* Masonry Grid Simulation (using Columns) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {filteredArtworks.length > 0 ? (
            filteredArtworks.map(artwork => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))
          ) : (
             <div className="col-span-full py-20 text-center text-gray-400 font-sans italic">
               No works found matching your criteria.
             </div>
          )}
        </div>

        {/* Load More */}
        <div className="py-16 text-center">
          <button className="border-b border-charcoal pb-1 text-xs font-bold tracking-widest hover:text-gold hover:border-gold transition-colors">
            LOAD MORE
          </button>
        </div>
      </div>
    </div>
  );
};