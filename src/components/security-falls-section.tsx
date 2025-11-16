"use client";

import { useState, useEffect, useRef } from "react";
import BlurText from "./BlurText";
import FallingText from "./FallingText";

export function SecurityFallsSection() {
  const [sectionOpacity, setSectionOpacity] = useState(0);
  const [showBlurText, setShowBlurText] = useState(false);
  const [droppingWords, setDroppingWords] = useState<number[]>([]);
  const [isFixed, setIsFixed] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

  const words = ["SHOULD", "FALL", "INTO", "PLACE"];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const sectionTop = sectionRef.current.offsetTop;
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const sectionBottom = sectionTop + sectionRef.current.offsetHeight;
      
      // Calculate distance scrolled into the section
      const scrollIntoSection = scrollPosition - (sectionTop - windowHeight);
      
      // Fade in the black screen
      if (scrollPosition > sectionTop - windowHeight * 0.5 && scrollPosition < sectionBottom - windowHeight * 1.2) {
        const fadeProgress = Math.min(Math.max((scrollPosition - (sectionTop - windowHeight * 0.5)) / (windowHeight * 0.3), 0), 1);
        setSectionOpacity(fadeProgress);
      } else if (scrollPosition >= sectionBottom - windowHeight * 1.2) {
        // Start fading out as approaching the end
        const fadeOutProgress = Math.max(1 - ((scrollPosition - (sectionBottom - windowHeight * 1.2)) / (windowHeight * 0.5)), 0);
        setSectionOpacity(fadeOutProgress);
      } else {
        setSectionOpacity(0);
      }
      
      // Show blur text once black screen is fully visible, hide before end
      if (sectionOpacity >= 0.9 && scrollPosition < sectionBottom - windowHeight * 1.2) {
        setShowBlurText(true);
      } else {
        setShowBlurText(false);
      }
      
      // Drop words in one by one as user scrolls further
      if (scrollIntoSection > windowHeight * 1.2 && scrollPosition < sectionBottom - windowHeight * 1.2) {
        const wordsToShow = Math.min(Math.floor((scrollIntoSection - windowHeight * 1.2) / (windowHeight * 0.2)), words.length);
        setDroppingWords(Array.from({ length: wordsToShow }, (_, i) => i));
      } else {
        setDroppingWords([]);
      }
      
      // Stop being fixed when scrolled past the fade-out zone
      if (scrollPosition > sectionBottom - windowHeight * 0.7) {
        setIsFixed(false);
      } else {
        setIsFixed(true);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionOpacity, words.length]);

  return (
    <div ref={sectionRef} className="h-[300vh] relative">
      {/* Fixed/absolute black screen covering entire page */}
      <div 
        className={`${isFixed ? 'fixed' : 'absolute'} inset-0 bg-black z-50`}
        style={{ 
          opacity: sectionOpacity,
          pointerEvents: sectionOpacity > 0 ? 'auto' : 'none'
        }}
      >
        {/* Falling words */}
        {words.map((word, index) => 
          droppingWords.includes(index) && (
            <div 
              key={`${word}-${index}`}
              style={{ 
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                zIndex: 1
              }}
            >
              <FallingText 
                text={word}
                trigger="auto"
                gravity={1.2}
                fontSize="4rem"
                fontWeight="normal"
                backgroundColor="transparent"
                wireframes={false}
                mouseConstraintStiffness={0.2}
              />
            </div>
          )
        )}
        
        {/* BlurText at bottom - positioned to catch falling words */}
        {showBlurText && (
          <div className="absolute bottom-16 left-0 right-0 z-10 flex justify-center">
            <BlurText
              text="GOOD SECURITY"
              animateBy="words"
              delay={100}
              className="text-7xl md:text-9xl font-bold"
              threshold={0}
              direction="bottom"
            />
          </div>
        )}
      </div>
    </div>
  );
}

