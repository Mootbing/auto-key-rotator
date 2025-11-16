"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface CircularRotorProps {
  text?: string;
  radius?: number;
  spinDuration?: number;
  className?: string;
}

export function CircularRotor({
  text = "11000+ CLIENTS PROTECTED • ",
  radius = 800,
  spinDuration = 40,
  className = ""
}: CircularRotorProps) {
  const letters = Array.from(text);
  const angleStep = 360 / letters.length;

  return (
    <div className={`relative w-full overflow-hidden ${className}`} style={{ height: `${radius / 3}px` }}>
      <motion.div
        className="absolute left-1/2 -translate-x-1/2"
        style={{
          width: radius * 2,
          height: radius * 2,
          top: `-${radius * 0.7}px`,
        }}
        animate={{ rotate: -360 }}
        transition={{
          duration: spinDuration,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {letters.map((letter, i) => {
          const angle = (angleStep * i * Math.PI) / 180;
          const x = radius * Math.sin(angle);
          const y = -radius * Math.cos(angle);
          const rotation = angleStep * i;

          return (
            <span
              key={i}
              className="absolute text-2xl font-bold tracking-wider backdrop-blur-sm bg-white/10 border border-white/20 px-3 py-1 rounded-lg shadow-lg"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
                textShadow: '0 0 10px rgba(255, 255, 255, 0.3)',
                color: 'rgba(255, 255, 255, 0.9)',
              }}
            >
              {letter}
            </span>
          );
        })}
      </motion.div>
    </div>
  );
}

