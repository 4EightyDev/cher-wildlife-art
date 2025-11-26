import React from 'react';

export const Contact: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-alabaster">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-12">
           <h1 className="text-4xl font-sans font-bold tracking-[0.2em] mb-4 text-charcoal">
            INQUIRIES
          </h1>
          <p className="font-serif text-gray-600 italic">
            For acquisitions, commissions, or press inquiries.
          </p>
        </div>

        <form className="bg-white p-8 md:p-12 shadow-sm border border-gray-100 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-charcoal mb-2">First Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 p-3 focus:border-gold focus:outline-none transition-colors" />
            </div>
            <div>
              <label className="block text-xs font-bold tracking-widest uppercase text-charcoal mb-2">Last Name</label>
              <input type="text" className="w-full bg-gray-50 border border-gray-200 p-3 focus:border-gold focus:outline-none transition-colors" />
            </div>
          </div>

          <div>
             <label className="block text-xs font-bold tracking-widest uppercase text-charcoal mb-2">Email Address</label>
             <input type="email" className="w-full bg-gray-50 border border-gray-200 p-3 focus:border-gold focus:outline-none transition-colors" />
          </div>

          <div>
             <label className="block text-xs font-bold tracking-widest uppercase text-charcoal mb-2">Subject</label>
             <select className="w-full bg-gray-50 border border-gray-200 p-3 focus:border-gold focus:outline-none transition-colors">
               <option>Acquisition Inquiry</option>
               <option>Commission Request</option>
               <option>Press / Interview</option>
               <option>General Inquiry</option>
             </select>
          </div>

          <div>
             <label className="block text-xs font-bold tracking-widest uppercase text-charcoal mb-2">Message</label>
             <textarea rows={6} className="w-full bg-gray-50 border border-gray-200 p-3 focus:border-gold focus:outline-none transition-colors"></textarea>
          </div>

          <button type="button" className="w-full bg-charcoal text-white py-4 text-xs font-bold tracking-[0.2em] hover:bg-gold transition-colors">
            SEND MESSAGE
          </button>
        </form>

        <div className="mt-12 text-center text-xs font-sans tracking-widest text-gray-500">
          <p className="mb-2">DIRECT STUDIO LINE</p>
          <p className="text-charcoal mb-6">+1 (555) 019-2834</p>
          <p className="mb-2">EMAIL</p>
          <p className="text-charcoal">studio@cherwildlife.com</p>
        </div>
      </div>
    </div>
  );
};