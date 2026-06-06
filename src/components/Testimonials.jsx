'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, Heart } from 'lucide-react';

export default function Testimonials() {
  const reviews = [
    {
      quote: "I was extremely anxious about my makeup looking heavy, but Palini created the most beautiful, natural glass skin look. It lasted from the morning pheras to the late-night reception. I got endless compliments!",
      name: "Aditi Sharma",
      location: "BANGALORE BRIDE",
      rating: 5,
      date: "Dec 2025"
    },
    {
      quote: "Palini is a true artist. She handled my heavy silk Kanjeevaram draping, double dupatta styling, and created a classic royal registry look that felt incredibly lightweight and photographed like a dream.",
      name: "Meera Hegde",
      location: "MYSORE BRIDE",
      rating: 5,
      date: "Jan 2026"
    },
    {
      quote: "Her skincare prep sessions are absolutely masterclass. She curated a dewy pastel-toned look for my outdoor sunset wedding that didn't smudge or crease despite the coastal humidity.",
      name: "Riya Patel",
      location: "MUMBAI BRIDE",
      rating: 5,
      date: "Feb 2026"
    }
  ];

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
    <section id="testimonials" className="py-24 relative overflow-hidden border-t border-border/50 bg-card/10">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">04 / LOVE STORIES</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground">
            From Our Brides
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onMouseMove={handleMouseMove}
              className="glow-card group p-6 rounded-[2rem] border border-border bg-card/45 backdrop-blur-md shadow-lg flex flex-col justify-between text-left"
            >
              <div>
                {/* Rating & Icons */}
                <div className="flex items-center justify-between mb-6 z-25 relative">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: rev.rating }).map((_, idz) => (
                      <Star key={idz} className="w-3.5 h-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-gold/20 group-hover:text-gold/40 transition-colors" />
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-champagne/90 font-serif font-light italic leading-relaxed mb-6 z-20 relative">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author Details */}
              <div className="pt-5 border-t border-border/50 z-20 relative flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold font-serif text-foreground group-hover:text-gold transition-colors">
                    {rev.name}
                  </h4>
                  <span className="text-[8px] font-bold font-mono tracking-widest text-muted-foreground/60 mt-0.5 block">
                    {rev.location}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-[8px] font-bold font-mono text-gold bg-gold/5 px-2 py-1 rounded border border-gold/15">
                  <Heart className="w-2.5 h-2.5 fill-gold/50" /> {rev.date}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
