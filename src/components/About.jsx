'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, ShieldCheck, Star } from 'lucide-react';

export default function About() {
  const values = [
    {
      icon: <Sparkles className="w-4 h-4 text-gold" />,
      title: "Royal Skin Prep",
      desc: "Every makeover begins with high-end, luxury skincare preparation tailored to your skin type, ensuring your makeup remains flawless for 16+ hours."
    },
    {
      icon: <Heart className="w-4 h-4 text-gold" />,
      title: "Customized Bridal Styles",
      desc: "We believe in enhancing your natural contours. We design bespoke looks ranging from subtle, dewy glass skin to dramatic traditional royal registry makeup."
    },
    {
      icon: <ShieldCheck className="w-4 h-4 text-gold" />,
      title: "Ultra-Premium Products",
      desc: "Only utilizing top-tier international makeup brands (Chanel, Dior, Charlotte Tilbury, Tom Ford, and Estée Lauder) to guarantee camera-ready excellence."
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
    <section id="about" className="py-24 relative overflow-hidden border-t border-border/50">
      {/* Soft background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[40%] right-[-10%] w-[350px] h-[350px] rounded-full bg-burgundy/10 blur-[90px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">01 / OUR STORY</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground">
            Meet Palini Acharya
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Brand Philosophy Text Block (Left) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            onMouseMove={handleMouseMove}
            className="glow-card lg:col-span-7 flex flex-col justify-between p-8 rounded-[2.5rem] border border-border bg-card/45 backdrop-blur-md shadow-lg text-left"
          >
            <div>
              <span className="text-[9px] font-bold font-mono tracking-widest text-gold mb-6 block uppercase">THE PHILOSOPHY OF BESPOKE BEAUTY</span>
              <p className="text-xl text-champagne font-serif font-light italic leading-relaxed mb-6">
                "A wedding day is not just an event; it is an emotional legacy. Your makeover should be as unique and unforgettable as the love story you are celebrating."
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                Palini Acharya is a highly sought-after bridal makeup artist specializing in luxury wedding transformations, pre-wedding festivities, and high-fashion editorial styling. With years of experience prepping brides across India, her signature touch combines flawless skin textures with modern luxury definitions.
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                By understanding lighting mechanics, digital photography resolutions, and regional wedding rituals, she preps each bride to ensure they radiate confidence from the walk down the aisle to the final reception dance.
              </p>
            </div>

            {/* Quick credentials banner */}
            <div className="mt-8 pt-6 border-t border-border/50 flex flex-wrap gap-6 text-[9px] font-mono font-bold text-gold">
              <span>BESPOKE CONSULTATIONS</span>
              <span>•</span>
              <span>PREMIUM EXPERIENCES ONLY</span>
              <span>•</span>
              <span>NATIONWIDE TRAVEL</span>
            </div>
          </motion.div>

          {/* Pillars List (Right) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {values.map((val, idx) => (
              <motion.div
                key={val.title}
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onMouseMove={handleMouseMove}
                className="glow-card p-6 rounded-2xl border border-border bg-card/30 backdrop-blur-sm shadow-md flex gap-4 items-start text-left group"
              >
                <div className="p-3 rounded-xl bg-card border border-border/80 group-hover:border-gold/25 transition-all z-20 shrink-0">
                  {val.icon}
                </div>
                <div className="z-20">
                  <h3 className="text-sm font-serif font-semibold text-foreground mb-1 group-hover:text-gold transition-colors">
                    {val.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
