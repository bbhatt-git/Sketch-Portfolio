'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[var(--background)] border-b-[3px] border-dashed border-[var(--border)] py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <Link href="/" className="font-heading text-3xl md:text-4xl font-bold text-[var(--foreground)] -rotate-2 hover:rotate-2 transition-transform">
          Bhupesh.
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-xl font-medium text-[var(--foreground)] hover:text-[var(--accent)] hover:-translate-y-1 transition-all"
            >
              {link.name}
            </Link>
          ))}

          <Link
            href="#contact"
            className="text-xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-6 py-2 bg-white wobbly shadow-hard shadow-hard-hover hover:bg-[var(--accent)] hover:text-white"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden z-50">
          <button
            className="text-[var(--foreground)] border-2 border-[var(--border)] p-2 bg-white wobbly shadow-hard shadow-hard-hover active:shadow-hard-active"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed inset-0 z-40 bg-[var(--background)] flex flex-col items-center justify-center gap-8 md:hidden bg-[radial-gradient(var(--muted)_1px,transparent_1px)] [background-size:24px_24px]"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-heading text-5xl font-bold text-[var(--foreground)] hover:text-[var(--accent)] hover:rotate-2 transition-all"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 font-heading text-4xl font-bold text-[var(--foreground)] border-[4px] border-[var(--border)] px-8 py-4 bg-white wobbly shadow-hard-lg shadow-hard-hover hover:bg-[var(--accent)] hover:text-white rotate-2"
            >
              Contact Me!
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
