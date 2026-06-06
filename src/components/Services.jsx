'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Calendar, Heart, Shield, CheckCircle } from 'lucide-react';

export default function Services() {
  const packages = [
    {
      title: "Signature Royal Bridal Makeover",
      subtitle: "The Complete Wedding Day Experience",
      desc: "An ultra-premium transformation curated for your main wedding ritual. Focuses on longevity, precision lighting design, and camera-ready dewy finishes.",
      inclusions: [
        "Premium HD or Airbrush Makeup application",
        "Luxury custom skin prep & hydration session",
        "Bespoke bridal hair styling & extension setup",
        "Dupatta draping, jewelry setting & attire styling",
        "Luxury custom lash application"
      ],
      tag: "MOST REQUESTED"
    },
    {
      title: "Engagement & Sangeet Makeover",
      subtitle: "Festive Glamour & Modern Sophistication",
      desc: "Designed to match the high-energy, vibrant atmosphere of pre-wedding events. Perfect for high-contrast evening lighting.",
      inclusions: [
        "Bespoke glam or dewy makeup application",
        "HD cameras optimized base setting",
        "Creative event hair styling & accessories setting",
        "Sari draping or lehenga styling",
        "Bespoke lashes and contouring"
      ],
      tag: "FESTIVE ESSENTIAL"
    },
    {
      title: "Editorial & Reception Makeover",
      subtitle: "High-Fashion, Minimalist Luxury",
      desc: "For the post-wedding celebration or fashion catalogs. Blends contemporary trends with sleek, clean editorial aesthetics.",
      inclusions: [
        "Fashion-forward editorial makeup style",
        "Sleek minimalist or structural hair design",
        "Pre-event skin glossing treatment",
        "Wardrobe alignment & jewelry placement",
        "Custom lash design"
      ],
      tag: "MODERN CHIC"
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
    <section id="services" className="py-24 relative overflow-hidden border-t border-border/50 bg-card/20">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">02 / SERVICES</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground">
            Bespoke Makeup Services
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              onMouseMove={handleMouseMove}
              className="glow-card group flex flex-col justify-between p-6 rounded-[2.5rem] border border-border bg-card/40 backdrop-blur-md shadow-lg text-left"
            >
              <div>
                {/* Header Tag */}
                <div className="flex items-center justify-between mb-6 z-20 relative">
                  <span className="text-[8px] font-bold font-mono tracking-widest text-gold bg-gold/5 border border-gold/25 px-2.5 py-1 rounded-md">
                    {pkg.tag}
                  </span>
                  <Heart className="w-4 h-4 text-gold/60 group-hover:text-gold transition-colors" />
                </div>

                {/* Titles */}
                <h3 className="text-xl font-serif font-semibold text-foreground mb-1 group-hover:text-gold transition-colors z-20 relative">
                  {pkg.title}
                </h3>
                <h4 className="text-[10px] font-bold font-mono tracking-wide text-muted-foreground uppercase mb-4 z-20 relative">
                  {pkg.subtitle}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6 z-20 relative">
                  {pkg.desc}
                </p>

                {/* Inclusions List */}
                <ul className="space-y-3.5 mb-8 z-20 relative">
                  {pkg.inclusions.map((inclusion, idy) => (
                    <li key={idy} className="flex items-start gap-3 text-xs text-muted-foreground/95 leading-relaxed">
                      <CheckCircle className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{inclusion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price CTA */}
              <div className="pt-6 border-t border-border/50 z-20 relative flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold font-mono text-muted-foreground/60 tracking-wider">INVESTMENT</span>
                  <span className="text-xs font-bold font-mono text-foreground mt-0.5">PRICE ON REQUEST</span>
                </div>
                <a
                  href="#booking"
                  className="inline-flex items-center justify-center bg-primary/10 border border-gold/25 hover:bg-primary hover:text-primary-foreground text-gold text-[10px] font-bold font-mono tracking-widest px-4 py-2 rounded-full transition-all cursor-pointer"
                >
                  INQUIRE
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
