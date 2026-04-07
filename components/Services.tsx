'use client';

import { motion } from 'framer-motion';
import { Palette, Code, Layout, Smartphone, Zap, Globe } from 'lucide-react';

const services = [
  {
    icon: <Layout className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Interface Design',
    description: 'Creating intuitive, messy-but-usable interfaces that prioritize human focus.',
    rotation: 'rotate-1'
  },
  {
    icon: <Code className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Web Engineering',
    description: 'Building high-performance applications with modern, scalable architectures.',
    rotation: '-rotate-1'
  },
  {
    icon: <Smartphone className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Mobile Experience',
    description: 'Ensuring seamless interaction and visual consistency across all touchpoints.',
    rotation: 'rotate-2'
  },
  {
    icon: <Zap className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Optimization',
    description: 'Refining performance to ensure every interaction feels instantaneous.',
    rotation: '-rotate-2'
  },
  {
    icon: <Globe className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Digital Strategy',
    description: 'Aligning technical execution with long-term product and brand goals.',
    rotation: 'rotate-1'
  },
  {
    icon: <Palette className="w-8 h-8" strokeWidth={2.5} />,
    title: 'Visual Identity',
    description: 'Developing cohesive visual systems that resonate with creative audiences.',
    rotation: '-rotate-1'
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[var(--background)] relative">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-16 relative">
              <h2 className="font-heading text-5xl md:text-6xl font-bold text-[var(--foreground)] inline-block relative">
                Capabilities
                {/* Hand-drawn circle around title */}
                <svg className="absolute -inset-4 w-[calc(100%+2rem)] h-[calc(100%+2rem)] text-[var(--accent)] -z-10" viewBox="0 0 200 100" preserveAspectRatio="none">
                  <path d="M100,10 C30,10 10,40 10,50 C10,80 40,90 100,90 C160,90 190,70 190,50 C190,20 150,10 100,10 Z" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="10 5" />
                </svg>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <motion.div 
                  key={index} 
                  className={`bg-white border-[3px] border-[var(--border)] p-8 wobbly-md shadow-hard ${service.rotation} hover:rotate-0 transition-transform duration-300 relative group`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <div className="mb-6 text-[var(--foreground)] p-4 border-2 border-[var(--border)] rounded-full inline-block bg-[var(--post-it)] wobbly shadow-sm">
                    {service.icon}
                  </div>
                  <h3 className="font-heading text-3xl font-bold text-[var(--foreground)] mb-4">
                    {service.title}
                  </h3>
                  <p className="text-xl text-[var(--foreground)] leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
