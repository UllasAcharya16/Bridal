'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function GoldParticles() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 35 }).map((_, i) => ({
      id: i,
      size: Math.random() * 3.5 + 1.5,
      x: Math.random() * 100, // horizontal start percent
      y: Math.random() * 100, // vertical start percent
      driftX: Math.random() * 40 - 20, // drift range
      driftY: -(Math.random() * 100 + 50), // move upwards
      duration: Math.random() * 15 + 15,
      delay: Math.random() * -30,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-gradient-to-tr from-gold/40 via-champagne/30 to-transparent"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          animate={{
            x: [0, p.driftX, 0],
            y: [0, p.driftY],
            opacity: [0.1, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
