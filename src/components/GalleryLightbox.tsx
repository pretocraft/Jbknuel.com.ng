import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2, Layers } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import { GalleryItem } from '../types';

export default function GalleryLightbox() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(null);

  // Distinct categories matching user specified materials
  const categories = [
    'All',
    'Tipper Truck & Sand',
    'Sharp Sand',
    'Granite',
    'Timber Planks',
    'Concrete Blocks',
    'Cement Bags',
    'Construction Sites'
  ];

  // Filter items
  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(item => item.category === selectedCategory);

  const openLightbox = (item: GalleryItem) => {
    // Find index in filtered items to allow natural sliding
    const index = filteredItems.findIndex(f => f.id === item.id);
    if (index !== -1) {
      setActiveImageIndex(index);
    }
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex(prev => (prev === 0 ? filteredItems.length - 1 : prev! - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeImageIndex !== null) {
      setActiveImageIndex(prev => (prev === filteredItems.length - 1 ? 0 : prev! + 1));
    }
  };

  return (
    <section id="gallery-portfolio" className="relative py-24 bg-zinc-50 border-t border-[#D4AF37]/10">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.03)_0%,transparent_50%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#D4AF37]/20 rounded-full text-[#D4AF37] text-[10px] tracking-widest uppercase font-heading font-bold mb-4">
            <Layers className="w-3 h-3" /> JKB NUEL Portfolio
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-black tracking-tight text-zinc-900 uppercase sm:leading-tight">
            Our Project <span className="text-gold-500 gold-text-gradient">Gallery</span>
          </h2>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-4 rounded-full" />
          <p className="text-zinc-600 text-sm md:text-base max-w-2xl mx-auto mt-4 font-sans leading-relaxed">
            Witness the structural integrity of JKB NUEL in action. Our premium sand, precision vibrated blocks, top-tier cement, and lumber active on major Lagos sites.
          </p>
        </div>

        {/* Categories Tab Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              id={`gallery-cat-${category.replace(/\s+/g, '-').toLowerCase()}`}
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setActiveImageIndex(null);
              }}
              className={`px-4 py-2 text-xs font-heading font-bold uppercase tracking-widest rounded-lg border transition-all duration-300 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37] shadow-[0_4px_12px_rgba(212,175,55,0.25)]'
                  : 'bg-white text-zinc-600 border-zinc-200/60 hover:border-[#D4AF37]/50 hover:text-zinc-900'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Masonry Layout Grid */}
        <motion.div 
          layout
          className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                id={`gallery-item-${item.id}`}
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="break-inside-avoid relative overflow-hidden rounded-xl border border-zinc-200/55 group bg-white cursor-pointer"
                onClick={() => openLightbox(item)}
              >
                {/* Visual Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-cover transform duration-700 ease-out group-hover:scale-105"
                  loading="lazy"
                />

                {/* Shimmer overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full p-5 flex flex-col justify-end transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
                  <span className="text-[#D4AF37] font-mono text-[10px] tracking-widest uppercase font-semibold">
                    {item.category}
                  </span>
                  <h3 className="text-zinc-900 text-sm font-heading font-extrabold tracking-wide uppercase mt-1">
                    {item.title}
                  </h3>
                  
                  <div className="flex items-center gap-1.5 text-zinc-600 text-[10px] tracking-widest mt-3 uppercase font-medium">
                    <Maximize2 className="w-3" /> Click To Inspect
                  </div>
                </div>

                {/* Subtle outer static gold trim line */}
                <div className="absolute inset-0 border-0 group-hover:border border-[#D4AF37]/20 rounded-xl transition-all duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state when no items match category */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-zinc-500 font-heading text-sm uppercase tracking-widest">
            Currently compiling photo records for this category.
          </div>
        )}

        {/* LIGHTBOX COMPONENT POPUP */}
        <AnimatePresence>
          {activeImageIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4"
              onClick={closeLightbox}
            >
              {/* Absolutes for buttons */}
              <button
                id="lightbox-close-btn"
                onClick={closeLightbox}
                className="absolute top-6 right-6 z-50 text-zinc-900/70 hover:text-zinc-900 bg-white/10 hover:bg-[#D4AF37]/30 p-3 rounded-full transition-all cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>

              <button
                id="lightbox-prev-btn"
                onClick={handlePrev}
                className="absolute left-4 z-50 text-zinc-900/70 hover:text-zinc-900 bg-white/10 hover:bg-[#D4AF37]/30 p-3 rounded-full transition-all cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                id="lightbox-next-btn"
                onClick={handleNext}
                className="absolute right-4 z-50 text-zinc-900/70 hover:text-zinc-900 bg-white/10 hover:bg-[#D4AF37]/30 p-3 rounded-full transition-all cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Central Box Panel */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                className="relative max-w-5xl max-h-[85vh] overflow-hidden flex flex-col items-center bg-white border border-[#D4AF37]/20 rounded-xl"
                onClick={(e) => e.stopPropagation()} // halt bubbling
              >
                <img
                  src={filteredItems[activeImageIndex].image}
                  alt={filteredItems[activeImageIndex].title}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] w-auto object-contain"
                />

                {/* Footer metadata description */}
                <div className="w-full bg-white p-5 text-center border-t border-[#D4AF37]/10 flex flex-col items-center justify-center">
                  <span className="text-gold-500 font-mono text-[10px] tracking-widest uppercase font-bold">
                    {filteredItems[activeImageIndex].category}
                  </span>
                  <h4 className="text-zinc-900 text-md font-heading font-extrabold tracking-wide uppercase mt-1 max-w-xl">
                    {filteredItems[activeImageIndex].title}
                  </h4>
                  <span className="text-zinc-500 text-[10px] font-mono mt-2 uppercase tracking-widest">
                    Image {activeImageIndex + 1} of {filteredItems.length}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
