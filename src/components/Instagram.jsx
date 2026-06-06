'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle } from 'lucide-react';
import { Instagram as InstaIcon } from './Icons';

export default function Instagram() {
  const posts = [
    {
      url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=400",
      likes: "1.2k",
      comments: "142"
    },
    {
      url: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?q=80&w=400",
      likes: "940",
      comments: "88"
    },
    {
      url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=400",
      likes: "2.1k",
      comments: "320"
    },
    {
      url: "https://images.unsplash.com/photo-1515688594390-b649af70d282?q=80&w=400",
      likes: "1.8k",
      comments: "215"
    }
  ];

  return (
    <section id="instagram" className="py-24 relative overflow-hidden border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">05 / SOCIALS</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground flex items-center gap-3">
            <InstaIcon className="w-8 h-8 text-gold" />
            @palini_makeover
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        {/* Social Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {posts.map((post, idx) => (
            <motion.a
              key={idx}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group aspect-square rounded-2xl overflow-hidden border border-border relative bg-card shadow-md cursor-pointer block"
            >
              {/* Image */}
              <img
                src={post.url}
                alt="Instagram preview"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 select-none"
                loading="lazy"
              />

              {/* Shimmer overlay */}
              <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6">
                <div className="flex items-center gap-1.5 text-gold text-xs font-mono font-bold">
                  <Heart className="w-4 h-4 fill-gold/50" />
                  <span>{post.likes}</span>
                </div>
                <div className="flex items-center gap-1.5 text-gold text-xs font-mono font-bold">
                  <MessageCircle className="w-4 h-4 fill-gold/20" />
                  <span>{post.comments}</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

      </div>
    </section>
  );
}
