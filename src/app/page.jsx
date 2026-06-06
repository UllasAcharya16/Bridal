'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Gallery from '@/components/Gallery';
import Testimonials from '@/components/Testimonials';
import Instagram from '@/components/Instagram';
import Contact from '@/components/Contact';
import WhatsAppButton from '@/components/WhatsAppButton';
import GoldParticles from '@/components/GoldParticles';

export default function Home() {
  return (
    <div className="relative min-h-screen bg-background grid-overlay transition-colors duration-300">
      
      {/* Background Animated Sparkles */}
      <GoldParticles />

      {/* Floating Header Navbar */}
      <Navbar />

      {/* Luxury Bridal Studio Sections */}
      <main className="flex-1 flex flex-col">
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Instagram />
        <Contact />
      </main>

      {/* Floating WhatsApp Quick Consultation Shortcut */}
      <WhatsAppButton />

      {/* Luxury Brand Footer */}
      <footer className="py-16 border-t border-border/40 text-center bg-card/45 backdrop-blur-md relative z-10 font-serif">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start text-left">
            <span className="text-sm font-bold tracking-wider text-foreground select-none flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              Palini Acharya
            </span>
            <span className="text-[8px] font-sans font-bold tracking-[0.25em] text-gold/80 uppercase mt-0.5 select-none">MAKEOVER</span>
          </div>
          <p className="text-[10px] text-muted-foreground/60 font-sans tracking-wide">
            © {new Date().getFullYear()} Palini Acharya Makeover. All rights reserved. Designed for Elegance.
          </p>
          <div className="flex items-center gap-6 text-[10px] font-sans font-bold tracking-widest text-gold uppercase">
            <a href="#about" className="hover:text-foreground transition-colors">OUR STORY</a>
            <a href="#services" className="hover:text-foreground transition-colors">SERVICES</a>
            <a href="#booking" className="hover:text-foreground transition-colors">REGISTRY</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
