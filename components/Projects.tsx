'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import { projectsData } from '@/data/projects';

export default function Projects() {
  const projects = projectsData.slice(0, 3);

  return (
    <section id="projects" className="py-20 bg-[var(--background)] relative">
      <div className="absolute top-0 left-0 w-full h-px border-t-2 border-dashed border-[var(--border)] opacity-20"></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <h2 className="font-heading text-5xl md:text-7xl font-bold text-[var(--foreground)] -rotate-2">
              Selected <br />
              <span className="text-[var(--accent)] underline decoration-wavy decoration-4 underline-offset-8">Work.</span>
            </h2>
            <Link
              href="/projects"
              className="font-heading text-2xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-6 py-2 bg-white wobbly shadow-hard shadow-hard-hover hover:bg-[var(--accent)] hover:text-white rotate-2"
            >
              View Archive &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="relative group h-full"
              >
                <div className="h-full flex flex-col bg-white border-[3px] border-[var(--border)] wobbly shadow-hard p-6">
                  <div className="aspect-video bg-[var(--muted)] border-2 border-[var(--border)] wobbly mb-6 overflow-hidden relative">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      className="object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-heading text-3xl font-bold text-[var(--foreground)]">
                        {project.title}
                      </h3>
                      <div className="flex gap-2">
                        {project.live_link && (
                          <a href={project.live_link} className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors">
                            <ExternalLink size={24} strokeWidth={2.5} />
                          </a>
                        )}
                        {project.source_link && (
                          <a href={project.source_link} className="text-[var(--foreground)] hover:text-[var(--accent)] transition-colors">
                            <Github size={24} strokeWidth={2.5} />
                          </a>
                        )}
                      </div>
                    </div>
                    
                    <p className="text-[var(--accent)] font-bold mb-4 text-lg">
                      {project.category}
                    </p>
                    
                    <p className="text-xl text-[var(--foreground)] mb-6 flex-1">
                      {project.short_description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech_stack.slice(0, 3).map((t) => (
                        <span key={t} className="text-lg font-bold px-3 py-1 bg-[var(--post-it)] border-2 border-[var(--border)] wobbly">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
