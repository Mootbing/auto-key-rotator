"use client";

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';

const faqData = [
  "How does automatic key rotation work?",
  "What platforms do you support?",
  "How do encrypted links protect my secrets?",
  "How quickly can keys be rotated in an emergency?",
  "What happens if a contractor tries to access an old key?",
  "How are keys stored and encrypted?",
  "Can I integrate this with my CI/CD pipeline?",
  "Is there a way to audit key access?"
];

interface FAQItemProps {
  question: string;
  index: number;
}

function FAQItem({ question, index }: FAQItemProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5, once: false });

  return (
    <motion.div
      ref={ref}
      initial={{ scale: 0.7, opacity: 0 }}
      animate={inView ? { scale: 1, opacity: 1 } : { scale: 0.7, opacity: 0 }}
      transition={{ duration: 0.3, delay: 0 }}
      className="mb-6"
    >
      <div className="p-6 bg-zinc-900 rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer border border-zinc-800 hover:border-zinc-700">
        <p className="text-white text-lg font-medium">{question}</p>
      </div>
    </motion.div>
  );
}

export function FAQSection() {
  return (
    <section className="bg-black py-32">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
            Everything you need to know about securing your secrets
          </p>
        </div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqData.map((question, index) => (
            <FAQItem key={index} question={question} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

