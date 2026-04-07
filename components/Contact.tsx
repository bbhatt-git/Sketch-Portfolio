'use client';

import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-[var(--background)] relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-16">
              <h2 className="font-heading text-5xl md:text-6xl font-bold text-[var(--foreground)] rotate-2">
                Let&apos;s talk!
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div className="bg-[var(--post-it)] border-[3px] border-[var(--border)] p-8 wobbly-md shadow-hard -rotate-1 relative">
                {/* Tape decoration */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-20 h-8 bg-gray-300/50 rotate-[2deg] z-10 backdrop-blur-sm"></div>

                <p className="text-2xl text-[var(--foreground)] leading-relaxed mb-8 font-heading">
                  Have a project in mind or just want to say hi? I&apos;m always open to discussing new opportunities and creative ideas.
                </p>
                <div className="space-y-8">
                  <div>
                    <h4 className="font-heading text-xl font-bold text-[var(--foreground)] mb-2">Email</h4>
                    <a href="mailto:hello@bbhatt.com.np" className="text-2xl font-bold text-[var(--accent)] hover:underline decoration-wavy underline-offset-4 transition-all">
                      hello@bbhatt.com.np
                    </a>
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold text-[var(--foreground)] mb-2">Location</h4>
                    <p className="text-2xl font-bold text-[var(--foreground)]">Mahendranagar, Nepal</p>
                  </div>
                  <div>
                    <h4 className="font-heading text-xl font-bold text-[var(--foreground)] mb-2">Phone</h4>
                    <a href="tel:+9779761184935" className="text-2xl font-bold text-[var(--foreground)] hover:underline decoration-wavy underline-offset-4 transition-all">
                      +977 9761184935
                    </a>
                  </div>
                </div>
              </div>

              <form className="space-y-6 bg-white border-[3px] border-[var(--border)] p-8 wobbly-md shadow-hard rotate-1">
                <div className="space-y-2">
                  <label className="font-heading text-xl font-bold text-[var(--foreground)]">Your Name</label>
                  <input
                    type="text"
                    className="w-full bg-[var(--background)] border-2 border-[var(--border)] p-4 wobbly focus:border-[var(--secondary-accent)] focus:ring-2 focus:ring-[var(--secondary-accent)]/20 outline-none transition-all text-xl placeholder:text-[var(--foreground)]/40"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-heading text-xl font-bold text-[var(--foreground)]">Your Email</label>
                  <input
                    type="email"
                    className="w-full bg-[var(--background)] border-2 border-[var(--border)] p-4 wobbly focus:border-[var(--secondary-accent)] focus:ring-2 focus:ring-[var(--secondary-accent)]/20 outline-none transition-all text-xl placeholder:text-[var(--foreground)]/40"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-heading text-xl font-bold text-[var(--foreground)]">Message</label>
                  <textarea
                    rows={4}
                    className="w-full bg-[var(--background)] border-2 border-[var(--border)] p-4 wobbly focus:border-[var(--secondary-accent)] focus:ring-2 focus:ring-[var(--secondary-accent)]/20 outline-none transition-all text-xl resize-none placeholder:text-[var(--foreground)]/40"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full font-heading text-2xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-8 py-4 bg-white wobbly shadow-hard shadow-hard-hover hover:bg-[var(--accent)] hover:text-white flex items-center justify-center gap-3"
                >
                  <Send size={24} strokeWidth={2.5} />
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
