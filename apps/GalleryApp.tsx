
import React from 'react';
import { Search, Grid, LayoutGrid, MoreVertical } from 'lucide-react';

const GalleryApp: React.FC = () => {
  const images = Array.from({ length: 24 }).map((_, i) => `https://picsum.photos/seed/${i + 40}/300/300`);

  return (
    <div className="h-full bg-black flex flex-col">
      <div className="p-6 flex items-center justify-between text-white">
        <h2 className="text-3xl font-light">Pictures</h2>
        <div className="flex space-x-4 opacity-70">
          <Search size={22} />
          <MoreVertical size={22} />
        </div>
      </div>

      <div className="px-6 flex space-x-6 text-sm font-semibold text-white/50 mb-4">
        <span className="text-white border-b-2 border-white pb-1">All</span>
        <span>Albums</span>
        <span>Stories</span>
      </div>

      <div className="flex-1 overflow-y-auto grid grid-cols-3 gap-1 px-1">
        {images.map((src, i) => (
          <div key={i} className="aspect-square relative group overflow-hidden">
            <img 
              src={src} 
              alt={`Photo ${i}`} 
              className="w-full h-full object-cover transition-transform group-hover:scale-110" 
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryApp;
