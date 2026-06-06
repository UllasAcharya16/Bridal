'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Eye, Grid } from 'lucide-react';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'All Looks' },
    { id: 'traditional', label: 'Royal Traditional' },
    { id: 'modern', label: 'Modern Dewy' },
    { id: 'reception', label: 'Reception Glam' }
  ];

  const images = [
    {
      url: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=600",
      title: "Royal Crimson Bride",
      category: "traditional",
      desc: "Traditional red lehenga makeover with sharp golden eyes & crimson lips."
    },
    {
      url: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?q=80&w=600",
      title: "Golden Hour Glow",
      category: "modern",
      desc: "Dewy champagne skin texture paired with clean structural liners."
    },
    {
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=600",
      title: "Elegant Sangeet Pastel",
      category: "modern",
      desc: "Soft pink undertones designed for festive outdoor lighting."
    },
    {
      url: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600",
      title: "Editorial Reception Silk",
      category: "reception",
      desc: "High-contrast structural hair design with a classic velvet lip."
    },
    {
      url: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600",
      title: "Traditional Kundan Portrait",
      category: "traditional",
      desc: "Classic bridal definition featuring heavy jewelry setting and thick lashes."
    },
    {
      url: "https://images.unsplash.com/photo-1519225495810-7512c696505a?q=80&w=600",
      title: "Sun-Kissed Mehndhi Glam",
      category: "reception",
      desc: "Luminous gold highlights matching warm outdoor daytime events."
    }
  ];

  const filteredImages = activeFilter === 'all'
    ? images
    : images.filter(img => img.category === activeFilter);

  // Mousemove handler for card borders
  const handleMouseMove = (e) => {
    const { currentTarget, clientX, clientY } = e;
    const rect = currentTarget.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    currentTarget.style.setProperty('--mouse-x', `${x}px`);
    currentTarget.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <section id="gallery" className="py-24 relative overflow-hidden border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">03 / PORTFOLIO</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground">
            The Bridal Gallery
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        {/* Categories Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-12 border-b border-border/50 pb-6 w-full">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-xs font-bold font-mono tracking-widest uppercase transition-all relative cursor-pointer ${
                activeFilter === cat.id
                  ? 'text-gold bg-primary/10 border border-gold/30'
                  : 'text-muted-foreground hover:text-foreground border border-transparent'
              }`}
            >
              {cat.label}
              {activeFilter === cat.id && (
                <motion.div 
                  layoutId="activeGalleryIndicator"
                  className="absolute bottom-0 left-4 right-4 h-[1px] bg-gold"
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((img, idx) => (
              <motion.div
                layout
                key={img.title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25 }}
                onMouseMove={handleMouseMove}
                className="glow-card group rounded-[2rem] border border-border bg-card/25 backdrop-blur-md overflow-hidden relative shadow-lg flex flex-col justify-between"
              >
                {/* Image Container with Hover zoom */}
                <div className="relative aspect-[4/5] overflow-hidden w-full z-10">
                  <img
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out select-none"
                    loading="lazy"
                  />
                  {/* Subtle vignette on image */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />
                  
                  {/* Floating click to view indicator */}
                  <div className="absolute inset-0 flex items-center justify-center bg-background/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="w-10 h-10 rounded-full bg-card border border-gold/40 flex items-center justify-center shadow-lg">
                      <Eye className="w-4 h-4 text-gold" />
                    </div>
                  </div>
                </div>

                {/* Details Footer */}
                <div className="p-5 relative z-20 text-left border-t border-border/50 bg-card/65">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-serif font-bold text-foreground group-hover:text-gold transition-colors">
                      {img.title}
                    </h3>
                    <span className="text-[8px] font-bold font-mono tracking-widest text-gold bg-gold/5 px-2 py-0.5 rounded border border-gold/15 uppercase">
                      {img.category}
                    </span>
                  </div>
                  <p className="text-[10px] text-muted-foreground leading-relaxed">
                    {img.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
