export type Biome = 'African Savannah' | 'North American Forest' | 'Arctic' | 'Rainforest' | 'Marine';
export type Category = 'Big Cats' | 'Ungulates' | 'Aviary' | 'Canines' | 'Marine';
export type Status = 'Available' | 'Sold' | 'Print Only';

export interface Artwork {
  id: string;
  title: string;
  slug: string;
  price: number | null; // Null implies "Inquire"
  dimensions: string; // e.g. "24x36 inches"
  medium: string; // e.g. "Oil on Belgian Linen"
  year: number;
  biome: Biome;
  category: Category;
  status: Status;
  description: string;
  story: string; // The "encounter" story
  images: {
    main: string;
    detailEye: string;
    texture: string; // Raking light shot
    framed: string;
    inSitu: string;
  };
}

export interface FilterState {
  category: Category | 'All';
  biome: Biome | 'All';
  status: Status | 'All';
}
