'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetch('/data/testimonials.json')
      .then((res) => res.json())
      .then((data) => setTestimonials(data));
  }, []);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="py-20 bg-[var(--background)]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-heading text-5xl md:text-7xl font-bold text-[var(--foreground)] -rotate-1 inline-block">
            Kind Words
          </h2>
        </div>

        <div className="relative">
          <div className="bg-white border-[3px] border-[var(--border)] p-8 md:p-12 wobbly-md shadow-hard relative z-10 min-h-[300px] flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <p className="font-heading text-3xl md:text-4xl text-[var(--foreground)] leading-relaxed mb-8">
                  &ldquo;{testimonials[currentIndex].content}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full border-[3px] border-[var(--border)] overflow-hidden wobbly shadow-sm">
                    <Image 
                      src={testimonials[currentIndex].image} 
                      alt={testimonials[currentIndex].name} 
                      width={64} 
                      height={64} 
                      className="object-cover w-full h-full"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-heading text-2xl font-bold text-[var(--foreground)]">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="text-xl text-[var(--accent)] font-bold">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="text-[var(--foreground)] border-[3px] border-[var(--border)] p-3 bg-white wobbly shadow-hard hover:bg-[var(--accent)] hover:text-white -rotate-2"
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={24} strokeWidth={3} />
            </button>
            <button
              onClick={next}
              className="text-[var(--foreground)] border-[3px] border-[var(--border)] p-3 bg-white wobbly shadow-hard hover:bg-[var(--accent)] hover:text-white rotate-2"
              aria-label="Next testimonial"
            >
              <ChevronRight size={24} strokeWidth={3} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
