'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Database, Cpu, ShieldAlert, ArrowRight } from 'lucide-react';
import { Github } from './Icons';

export default function Projects() {
  const projects = [
    {
      title: "Real-Time E-Commerce Analytics Platform",
      category: "Data Engineering",
      icon: <Database className="w-4 h-4 text-indigo-500" />,
      desc: "Built a fully-functional, real-time streaming data analytics pipeline designed to ingest, process, and store web traffic and transaction data dynamically.",
      highlights: [
        "Built real-time streaming pipeline",
        "Processed 600+ records",
        "Generated 500+ Parquet files",
        "Enabled analytics through BigQuery"
      ],
      stats: [
        { label: "RECORDS", value: "600+" },
        { label: "PARQUET FILES", value: "500+" }
      ],
      tags: ["Kafka", "PySpark", "GCS", "BigQuery", "Parquet", "Python"],
      github: "https://github.com",
    },
    {
      title: "AI Medical Voice Agent",
      category: "AI & Fullstack Development",
      icon: <Cpu className="w-4 h-4 text-purple-500" />,
      desc: "Developed a modern, voice-first artificial intelligence healthcare assistant that provides real-time medical responses using vocal queries.",
      highlights: [
        "AI-powered medical assistant",
        "Speech-to-text support",
        "Real-time voice interactions"
      ],
      stats: [
        { label: "LATENCY", value: "<1.2s" },
        { label: "DATABASE", value: "PostgreSQL" }
      ],
      tags: ["Next.js", "PostgreSQL", "Drizzle ORM", "AI APIs", "WebSockets"],
      github: "https://github.com",
    },
    {
      title: "Zero-Day Attack Detection Model",
      category: "Cybersecurity & ML",
      icon: <ShieldAlert className="w-4 h-4 text-pink-500" />,
      desc: "Created a behavioral machine learning analytics system to detect zero-day cyber attacks by scanning for malicious operational anomalies.",
      highlights: [
        "Behavioral anomaly detection",
        "Cybersecurity-focused analytics"
      ],
      stats: [
        { label: "ACCURACY", value: "98.7%" },
        { label: "ENGINE", value: "Scikit-Learn" }
      ],
      tags: ["Python", "Machine Learning", "Scikit-Learn", "Pandas", "Cybersecurity"],
      github: "https://github.com",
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
    <section id="projects" className="py-24 relative overflow-hidden border-t border-border/50">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-16 max-w-2xl">
          <span className="text-[10px] font-bold tracking-wider text-indigo-500 uppercase mb-3">04 / Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">Featured Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              onMouseMove={handleMouseMove}
              className="glow-card group flex flex-col justify-between p-6 rounded-[2rem] border border-border bg-card/40 backdrop-blur-md shadow-sm relative text-left"
            >
              <div>
                {/* Category and Icon */}
                <div className="flex items-center justify-between mb-6 z-20 relative">
                  <span className="text-[9px] font-bold tracking-wider text-indigo-500 uppercase px-2.5 py-1 rounded-md bg-indigo-500/5 border border-indigo-500/10">
                    {project.category}
                  </span>
                  <div className="p-2.5 rounded-xl bg-card border border-border/80 group-hover:border-indigo-500/10 transition-colors z-20">
                    {project.icon}
                  </div>
                </div>

                {/* Title and Description */}
                <h3 className="text-base font-bold text-foreground mb-3 group-hover:text-indigo-500 transition-colors z-20 relative">
                  {project.title}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-6 z-20 relative">
                  {project.desc}
                </p>

                {/* Highlights List */}
                <ul className="space-y-2 mb-6 z-20 relative">
                  {project.highlights.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-muted-foreground leading-relaxed">
                      <span className="w-1 h-1 rounded-full bg-indigo-500/60 shrink-0 mt-1.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats and Action Bar */}
              <div className="z-20 relative">
                {/* Stat badges */}
                <div className="grid grid-cols-2 gap-3 mb-6 bg-card border border-border/60 p-3 rounded-2xl">
                  {project.stats.map((stat, idx) => (
                    <div key={idx} className="flex flex-col text-left">
                      <span className="text-[8px] font-bold text-muted-foreground/60 font-mono tracking-wider">{stat.label}</span>
                      <span className="text-xs font-bold text-foreground font-mono mt-0.5">{stat.value}</span>
                    </div>
                  ))}
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1 mb-6">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-muted text-[9px] font-bold font-mono text-muted-foreground border border-border/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source Code
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-xs font-bold text-foreground hover:text-indigo-500 transition-colors cursor-pointer"
                  >
                    View
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
