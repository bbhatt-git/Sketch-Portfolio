'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Decorative scribbles - adjusted for better responsiveness */}
      <div className="absolute top-10 left-5 md:left-20 opacity-20 hidden sm:block animate-bounce" style={{ animationDuration: '3s' }}>
        <svg width="40" height="40" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 10 C 20 10, 10 40, 10 60 C 10 90, 40 90, 60 90 C 90 90, 90 60, 90 40 C 90 10, 60 10, 50 10 Z" stroke="currentColor" strokeWidth="4" strokeDasharray="8 4" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-5 md:right-20 opacity-20 hidden sm:block">
        <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="rotate-12">
          <path d="M10 10 L90 90 M90 10 L10 90" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container mx-auto px-6 z-10">
        <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: -2 }}
            transition={{ duration: 0.5, delay: 0.1, type: 'spring', stiffness: 100 }}
            className="inline-block bg-[var(--post-it)] px-4 py-2 wobbly shadow-hard border-2 border-[var(--border)]"
          >
            <span className="text-lg md:text-xl font-bold text-[var(--foreground)]">
              Hi, I&apos;m Bhupesh Bhatt 👋
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-heading text-fluid-h1 font-bold text-[var(--foreground)] leading-[1.05] tracking-tight"
          >
            I build things for the <br />
            <span className="text-[var(--accent)] inline-block hover:rotate-2 transition-transform">web.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl text-fluid-body text-[var(--foreground)] leading-relaxed"
          >
            A developer who loves crafting playful, human-centered digital experiences. No straight lines required.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4 justify-center items-center"
          >
            <a
              href="#projects"
              className="font-heading text-xl sm:text-2xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-6 sm:px-8 py-3 bg-white wobbly shadow-hard shadow-hard-hover hover:bg-[var(--accent)] hover:text-white -rotate-1"
            >
              See my work
            </a>
            <a
              href="#contact"
              className="font-heading text-xl sm:text-2xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] border-dashed px-6 sm:px-8 py-3 bg-[var(--muted)] wobbly shadow-hard shadow-hard-hover hover:bg-[var(--secondary-accent)] hover:text-white rotate-1"
            >
              Let&apos;s chat!
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
