'use client';

import React, { useState, useEffect } from 'react';
import { useTheme } from './ThemeProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Phone } from 'lucide-react';

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Bridal Gallery', href: '#gallery' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Consultation', href: '#booking' },
  ];

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center px-6 pointer-events-none">
      <header className={`w-full max-w-4xl glass-luxury rounded-3xl flex flex-col transition-all duration-300 pointer-events-auto shadow-[0_8px_30px_rgba(0,0,0,0.3)] ${
        scrolled ? 'py-3.5 px-6 border-gold/20 max-w-3xl rounded-full' : 'py-5 px-8'
      }`}>
        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <a href="#hero" className="text-base font-serif font-semibold tracking-wider text-foreground flex items-center gap-2 select-none">
            <span className="bg-gradient-to-r from-gold via-champagne to-gold w-2 h-2 rounded-full animate-pulse" />
            Palini Acharya
            <span className="text-[9px] font-sans font-light tracking-[0.2em] text-gold/80 uppercase mt-0.5 ml-1 hidden sm:inline-block">Makeover</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-xs font-semibold font-mono tracking-widest text-muted-foreground hover:text-gold transition-colors relative group py-1 uppercase"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={toggleTheme}
              className="p-1.5 rounded-full border border-border bg-card text-foreground hover:bg-accent hover:text-gold transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <a 
              href="#booking"
              className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase bg-primary text-primary-foreground px-4 py-1.5 rounded-full hover:opacity-90 transition-opacity cursor-pointer border border-border/10 shadow-sm"
            >
              <Phone className="w-3 h-3" />
              Book Now
            </a>
          </div>

          {/* Mobile Buttons */}
          <div className="flex items-center gap-2 md:hidden">
            <button 
              onClick={toggleTheme}
              className="p-1.5 rounded-full border border-border bg-card text-foreground hover:bg-accent transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 rounded-full border border-border bg-card text-foreground hover:bg-accent transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 pb-2 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-xs font-bold tracking-widest font-mono text-muted-foreground hover:text-gold transition-colors py-1.5 text-left pl-2 uppercase"
                  >
                    {link.name}
                  </a>
                ))}
                <a 
                  href="#booking" 
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center gap-1.5 text-xs font-bold tracking-wider uppercase bg-primary text-primary-foreground py-2.5 rounded-full hover:opacity-90 transition-opacity shadow-sm mt-2"
                >
                  <Phone className="w-4 h-4" />
                  Book Consultation
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
