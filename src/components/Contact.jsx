'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, Send, CheckCircle2, AlertCircle, Sparkles, Heart } from 'lucide-react';
import { Github, Linkedin } from './Icons';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    venue: '',
    packageType: 'bridal',
    guests: '0',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success

  const validate = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }

    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone number is required";
    } else if (!/^\+?[0-9]{10,14}$/.test(formData.phone.replace(/[\s-]/g, ''))) {
      tempErrors.phone = "Phone number is invalid";
    }

    if (!formData.date) tempErrors.date = "Wedding date is required";
    if (!formData.venue.trim()) tempErrors.venue = "Venue location is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');

    // Simulate API Call
    await new Promise(resolve => setTimeout(resolve, 1800));
    
    setStatus('success');
  };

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
    <section id="booking" className="py-24 relative overflow-hidden border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center text-center mb-16 w-full">
          <span className="text-[10px] font-bold tracking-wider text-gold uppercase mb-3 font-mono">06 / CONSULTATION</span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-wide text-foreground">
            Request A Consultation
          </h2>
          <div className="w-16 h-[1px] bg-gold mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Details (Left) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h3 className="text-2xl font-serif font-light text-foreground mb-4">
                Reserve Your Date
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed mb-6">
                Bridal dates are extremely exclusive and booked months in advance. Please fill out our registry questionnaire, and our beauty concierge will contact you within 24 hours to schedule a custom trial session.
              </p>
            </div>

            <div className="space-y-4">
              <div
                onMouseMove={handleMouseMove}
                className="glow-card p-4 rounded-xl border border-border bg-card/40 backdrop-blur-sm shadow-sm flex items-center gap-4 z-20"
              >
                <div className="p-2.5 rounded-lg bg-card border border-border/80 text-gold z-20">
                  <Calendar className="w-4 h-4" />
                </div>
                <div className="z-20">
                  <div className="text-[8px] font-bold text-muted-foreground/60 uppercase font-mono tracking-wider">Registry status</div>
                  <div className="text-xs font-bold text-foreground mt-0.5">
                    NOW BOOKING FOR LATE 2026 / 2027
                  </div>
                </div>
              </div>

              <div
                onMouseMove={handleMouseMove}
                className="glow-card p-4 rounded-xl border border-border bg-card/40 backdrop-blur-sm shadow-sm flex items-center gap-4 z-20"
              >
                <div className="p-2.5 rounded-lg bg-card border border-border/80 text-gold z-20">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="z-20">
                  <div className="text-[8px] font-bold text-muted-foreground/60 uppercase font-mono tracking-wider">Service area</div>
                  <div className="text-xs font-bold text-foreground mt-0.5">
                    NATIONWIDE TRAVEL & DESTINATION WEDDINGS
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form (Right) */}
          <div className="lg:col-span-7">
            <div
              onMouseMove={handleMouseMove}
              className="glow-card p-6 sm:p-8 rounded-[2.5rem] border border-border bg-card/25 backdrop-blur-xl shadow-lg relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="flex flex-col items-center justify-center py-12 text-center z-20 relative"
                  >
                    <CheckCircle2 className="w-12 h-12 text-gold mb-4 animate-bounce" />
                    <h3 className="text-lg font-serif font-bold text-foreground mb-2">Request Received</h3>
                    <p className="text-xs text-muted-foreground max-w-xs mb-6 leading-relaxed">
                      Thank you, {formData.name}. Your bridal consultation ticket has been registered. Our concierge will contact you shortly via email or phone.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-5 py-2.5 rounded-full text-[10px] font-bold tracking-wider uppercase border border-border bg-card hover:bg-accent text-foreground transition-colors cursor-pointer"
                    >
                      New Inquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6 z-20 relative"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Name */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="name" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Name</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all ${
                            errors.name ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="Your Name"
                        />
                        {errors.name && (
                          <span className="text-[10px] text-destructive flex items-center gap-1 font-semibold">
                            <AlertCircle className="w-3 h-3" /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="email" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Email</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all ${
                            errors.email ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="you@example.com"
                        />
                        {errors.email && (
                          <span className="text-[10px] text-destructive flex items-center gap-1 font-semibold">
                            <AlertCircle className="w-3 h-3" /> {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Phone */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="phone" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Phone Number</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all ${
                            errors.phone ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="+91 99999 99999"
                        />
                        {errors.phone && (
                          <span className="text-[10px] text-destructive flex items-center gap-1 font-semibold">
                            <AlertCircle className="w-3 h-3" /> {errors.phone}
                          </span>
                        )}
                      </div>

                      {/* Wedding Date */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="date" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Wedding Date</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all ${
                            errors.date ? 'border-destructive' : 'border-border'
                          }`}
                        />
                        {errors.date && (
                          <span className="text-[10px] text-destructive flex items-center gap-1 font-semibold">
                            <AlertCircle className="w-3 h-3" /> {errors.date}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      {/* Venue */}
                      <div className="sm:col-span-2 flex flex-col gap-1.5">
                        <label htmlFor="venue" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Venue Location</label>
                        <input
                          type="text"
                          id="venue"
                          name="venue"
                          value={formData.venue}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className={`px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all ${
                            errors.venue ? 'border-destructive' : 'border-border'
                          }`}
                          placeholder="City / Venue Name"
                        />
                        {errors.venue && (
                          <span className="text-[10px] text-destructive flex items-center gap-1 font-semibold">
                            <AlertCircle className="w-3 h-3" /> {errors.venue}
                          </span>
                        )}
                      </div>

                      {/* Guests */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="guests" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Add. Makeovers</label>
                        <select
                          id="guests"
                          name="guests"
                          value={formData.guests}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className="px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all"
                        >
                          <option value="0">None (Bride only)</option>
                          <option value="1-2">1 - 2 Guests</option>
                          <option value="3-5">3 - 5 Guests</option>
                          <option value="6+">6+ Guests</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {/* Package Type */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="packageType" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Service Tier</label>
                        <select
                          id="packageType"
                          name="packageType"
                          value={formData.packageType}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className="px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all"
                        >
                          <option value="bridal">Signature Royal Bridal Makeover</option>
                          <option value="engagement">Engagement / Sangeet Makeover</option>
                          <option value="editorial">Reception / Editorial Makeover</option>
                        </select>
                      </div>

                      {/* Note / Details */}
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="message" className="text-[9px] font-bold tracking-wider uppercase text-muted-foreground/85">Additional Requests</label>
                        <input
                          type="text"
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          disabled={status === 'sending'}
                          className="px-4 py-3 rounded-xl border bg-card/65 text-xs text-foreground focus:outline-none focus:ring-[1px] focus:ring-gold/40 focus:border-gold/40 transition-all"
                          placeholder="Themes, references, timelines..."
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3.5 rounded-full text-xs font-bold font-mono tracking-widest uppercase shadow-md hover:opacity-90 disabled:opacity-75 transition-opacity cursor-pointer border border-border/15"
                    >
                      {status === 'sending' ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                          Submitting Registration...
                        </>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          Submit Registry Ticket
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
