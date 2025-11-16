"use client";

import { useEffect, useState } from "react";

interface CyclingTextProps {
  phrases: string[];
  interval?: number;
}

export function CyclingText({ phrases, interval = 3000 }: CyclingTextProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % phrases.length);
        setIsAnimating(false);
      }, 500);
    }, interval);

    return () => clearInterval(timer);
  }, [phrases.length, interval]);

  return (
    <span
      className={`inline-block transition-all duration-500 ${
        isAnimating ? "opacity-0 -translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      {phrases[currentIndex]}
    </span>
  );
}

