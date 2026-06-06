'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      
      {/* Cinematic Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-45 dark:opacity-30 transition-opacity duration-1000"
          poster="https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1200"
        >
          <source 
            src="https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c054ba27dca9903097d1b6d922a9c31b&profile_id=139&oauth2_token_id=57447761" 
            type="video/mp4" 
          />
        </video>
        {/* Luxury Vignette & Shifting Color Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-tr from-burgundy/10 via-transparent to-gold/5" />
      </div>

      {/* Floating Decorative Gold Floral Elements */}
      <div className="absolute top-[20%] left-[-5%] pointer-events-none opacity-20 dark:opacity-10 animate-float">
        <svg width="250" height="250" viewBox="0 0 100 100" fill="none" stroke="url(#goldGrad)" strokeWidth="0.5">
          <path d="M50 10 C35 25, 30 45, 50 80 C70 45, 65 25, 50 10 Z" />
          <path d="M50 25 C40 35, 38 48, 50 70 C62 48, 60 35, 50 25 Z" />
          <path d="M50 40 C45 45, 44 52, 50 60 C56 52, 55 45, 50 40 Z" />
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#ebd5b3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute bottom-[10%] right-[-5%] pointer-events-none opacity-20 dark:opacity-10 animate-float-delayed">
        <svg width="300" height="300" viewBox="0 0 100 100" fill="none" stroke="url(#goldGrad2)" strokeWidth="0.5">
          <circle cx="50" cy="50" r="30" />
          <path d="M50 20 L50 80 M20 50 L80 50" />
          <path d="M28.8 28.8 L71.2 71.2 M28.8 71.2 L71.2 28.8" />
          <defs>
            <linearGradient id="goldGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ebd5b3" />
              <stop offset="100%" stopColor="#d4af37" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Main Content Area */}
      <div className="max-w-5xl mx-auto px-6 w-full text-center relative z-10 flex flex-col items-center">
        
        {/* Elite Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-card/60 backdrop-blur-md text-[10px] font-bold font-mono tracking-[0.25em] text-gold uppercase shadow-md mb-8"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          EXCLUSIVE BRIDAL MAKEUP STUDIO
        </motion.div>

        {/* Brand Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-serif font-light tracking-wide text-foreground leading-[1.05] mb-6 select-none"
        >
          Revealing Your <br />
          <span className="font-normal italic gold-text-shimmer">
            Timeless Elegance
          </span>
        </motion.h1>

        {/* Emotionally Compelling Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-sm sm:text-base md:text-lg text-champagne/80 font-serif font-light italic max-w-2xl mb-12 leading-relaxed"
        >
          For the bride who demands absolute perfection. Palini Acharya Makeover combines high-fashion luxury makeup and bespoke styling to write your wedding day story in radiant, unforgettable elegance.
        </motion.p>

        {/* Premium Booking CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <a
            href="#booking"
            className="w-full sm:w-auto text-center bg-primary text-primary-foreground px-8 py-4 rounded-full text-xs font-bold font-mono tracking-widest uppercase border border-gold/15 shadow-[0_0_20px_rgba(197,160,89,0.2)] hover:shadow-[0_0_30px_rgba(197,160,89,0.3)] transition-all cursor-pointer"
          >
            Request Bridal Consultation
          </a>
          <a
            href="#gallery"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-center border border-gold/20 bg-card/40 backdrop-blur-md text-foreground px-8 py-4 rounded-full text-xs font-bold font-mono tracking-widest uppercase hover:bg-accent hover:border-gold/40 transition-all cursor-pointer"
          >
            Explore Bridal looks
            <ArrowRight className="w-3.5 h-3.5 text-gold" />
          </a>
        </motion.div>

      </div>

      {/* Elegant Scroll Down Anchor */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-2 text-[8px] font-mono tracking-[0.3em] text-gold/60 select-none animate-pulse">
        <span>DISCOVER</span>
        <div className="w-[1px] h-8 bg-gradient-to-b from-gold/60 to-transparent" />
      </div>

    </section>
  );
}
