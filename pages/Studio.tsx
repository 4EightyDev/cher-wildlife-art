import React from 'react';

export const Studio: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-alabaster">
      <div className="container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-sans font-bold tracking-[0.2em] mb-12 text-center text-charcoal">
          THE STUDIO
        </h1>

        {/* SEO Bridge - Hidden visually but semantically present */}
        <h1 className="sr-only">About Cher (Formerly Cher Anderson)</h1>

        <div className="space-y-16">
          {/* Bio Section */}
          <section className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <img 
                src="https://images.unsplash.com/photo-1551024506-0bccd828d307?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Cher painting in studio" 
                className="w-full grayscale shadow-lg"
              />
              <p className="mt-4 text-[10px] text-gray-400 font-sans tracking-widest uppercase text-center">
                Cher at the easel, 2024
              </p>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-xl font-sans font-bold tracking-widest mb-6 text-gold">THE ARTIST</h2>
              <div className="prose prose-sm font-serif text-gray-600 leading-loose">
                <p className="mb-4">
                  For over two decades, Cher has defined the intersection of fine art and conservation. Formerly creating under the name Cher Anderson, her evolution to the mononym <strong>CHER</strong> marks a shift towards a more essentialist approach to wildlife rendering.
                </p>
                <p className="mb-4">
                  Her work is characterized by an obsessive attention to texture—the specific way light catches a polar bear’s guard hairs, or the rough topography of elephant skin. This is not photorealism, which seeks to mimic the camera, but "verisimilitude"—the appearance of truth.
                </p>
                <p>
                  Cher’s works are held in private collections across Europe, North America, and Asia, and she remains a signature member of the Society of Animal Artists.
                </p>
              </div>
            </div>
          </section>

          {/* Process Section */}
          <section>
            <h2 className="text-xl font-sans font-bold tracking-widest mb-8 text-center text-charcoal">FROM FIELD TO EASEL</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <h3 className="font-serif font-bold italic text-lg mb-4">1. Reference & Immersion</h3>
                <p className="text-sm font-sans text-gray-600 leading-relaxed">
                  Every painting begins in the wild. Cher travels annually to reference sites—from the Masai Mara to the Arctic Circle. Using telephoto lenses and sketches, she captures the behavioral nuances that photos alone miss.
                </p>
              </div>
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                 <h3 className="font-serif font-bold italic text-lg mb-4">2. The "Raking Light" Technique</h3>
                <p className="text-sm font-sans text-gray-600 leading-relaxed">
                  Back in the studio, the painting is built up in layers of oil on Belgian linen. Cher utilizes impasto techniques and palette knives to create a physical relief map on the canvas, ensuring the animal feels three-dimensional under gallery lighting.
                </p>
              </div>
            </div>
          </section>

          {/* Awards List */}
          <section className="bg-charcoal text-white p-12 text-center">
            <h2 className="text-xl font-sans font-bold tracking-widest mb-8 text-gold">RECOGNITION</h2>
            <ul className="space-y-4 font-serif text-sm italic opacity-80">
              <li>"Best in Show" - International Wildlife Art Salon, 2023</li>
              <li>Signature Member, Society of Animal Artists</li>
              <li>Conservation Artist of the Year, DSWF, 2021</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};