"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

interface CyclingTextProps {
  phrases: string[];
  interval?: number;
}

export function CyclingText({ phrases, interval = 3000 }: CyclingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeState, setFadeState] = useState<'in' | 'visible' | 'out'>('visible');

  useEffect(() => {
    const timer = setInterval(() => {
      // Start fade out with blur
      setFadeState('out');
      
      setTimeout(() => {
        // Change text and start fade in
        setCurrentIndex((prev) => (prev + 1) % phrases.length);
        setFadeState('in');
        
        setTimeout(() => {
          setFadeState('visible');
        }, 100);
      }, 600);
    }, interval);

    return () => clearInterval(timer);
  }, [phrases.length, interval]);

  const getAnimationProps = () => {
    switch(fadeState) {
      case 'out':
        return {
          filter: 'blur(10px)',
          opacity: 0,
          transition: { duration: 0.6 }
        };
      case 'in':
        return {
          filter: 'blur(5px)',
          opacity: 0,
          y: 4,
          transition: { duration: 0 }
        };
      case 'visible':
        return {
          filter: 'blur(0px)',
          opacity: 1,
          y: 0,
          transition: { duration: 0.5 }
        };
      default:
        return {
          filter: 'blur(0px)',
          opacity: 1,
          y: 0,
          transition: { duration: 0.3 }
        };
    }
  };

  return (
    <span className="relative inline-block" style={{ whiteSpace: 'nowrap' }}>
      <motion.span
        className="inline-block"
        animate={getAnimationProps()}
        style={{ willChange: 'transform, filter, opacity' }}
      >
        {phrases[currentIndex]}
      </motion.span>
    </span>
  );
}

