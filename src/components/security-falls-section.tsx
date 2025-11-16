"use client";

import { useState, useEffect, useRef } from "react";
import BlurText from "./BlurText";
import { motion } from "motion/react";

export function SecurityFallsSection() {
  const [sectionOpacity, setSectionOpacity] = useState(0);
  const [showBlurText, setShowBlurText] = useState(false);
  const [droppingWords, setDroppingWords] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  const words = ["SHOULD", "FALL", "INTO", "PLACE"];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const sectionTop = sectionRef.current.offsetTop;
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Calculate distance scrolled into the section
      const scrollIntoSection = scrollPosition - (sectionTop - windowHeight);
      
      // Fade in the black screen
      if (scrollPosition > sectionTop - windowHeight * 0.5) {
        const fadeProgress = Math.min(Math.max((scrollPosition - (sectionTop - windowHeight * 0.5)) / (windowHeight * 0.3), 0), 1);
        setSectionOpacity(fadeProgress);
      } else {
        setSectionOpacity(0);
      }
      
      // Show blur text once black screen is fully visible
      if (sectionOpacity >= 0.9) {
        setShowBlurText(true);
      } else {
        setShowBlurText(false);
      }
      
      // Drop words in one by one as user scrolls further
      if (scrollIntoSection > windowHeight * 1.2) {
        const wordsToShow = Math.min(Math.floor((scrollIntoSection - windowHeight * 1.2) / (windowHeight * 0.2)), words.length);
        setDroppingWords(Array.from({ length: wordsToShow }, (_, i) => i));
      } else {
        setDroppingWords([]);
      }
      
      // Hide everything when scrolled past the section
      const sectionBottom = sectionTop + sectionRef.current.offsetHeight;
      if (scrollPosition > sectionBottom) {
        setSectionOpacity(0);
        setShowBlurText(false);
        setDroppingWords([]);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionOpacity, words.length]);

  return (
    <div ref={sectionRef} className="h-[300vh] relative">
      {/* Fixed black screen covering entire page */}
      <div 
        className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-between py-32"
        style={{ 
          opacity: sectionOpacity,
          pointerEvents: sectionOpacity > 0 ? 'auto' : 'none'
        }}
      >
        {/* Dropping words at the top */}
        <div className="flex flex-col items-center gap-4 text-center">
          {words.map((word, index) => (
            <motion.div
              key={word}
              initial={{ y: -200, opacity: 0 }}
              animate={
                droppingWords.includes(index)
                  ? { y: 0, opacity: 1 }
                  : { y: -200, opacity: 0 }
              }
              transition={{
                type: "spring",
                damping: 15,
                stiffness: 100,
                delay: 0.1 * index
              }}
              className="text-7xl md:text-9xl font-bold"
            >
              {word}
            </motion.div>
          ))}
        </div>
        
        {/* BlurText at bottom - only show when black screen is visible */}
        {showBlurText && (
          <div>
            <BlurText
              text="GOOD SECURITY"
              animateBy="words"
              delay={100}
              className="text-6xl md:text-8xl font-bold"
              threshold={0}
              direction="bottom"
            />
          </div>
        )}
      </div>
    </div>
  );
}

