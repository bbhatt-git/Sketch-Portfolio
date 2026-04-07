'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import Image from 'next/image';
import { projectsData } from '@/data/projects';

function ProjectCard({ project, index }: { project: any, index: number }) {
  return (
    <motion.div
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
            {project.tech_stack.slice(0, 3).map((t: string) => (
              <span key={t} className="text-lg font-bold px-3 py-1 bg-[var(--post-it)] border-2 border-[var(--border)] wobbly">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projectsData.map((p) => p.category || 'Uncategorized'))];

  const filteredProjects =
    filter === 'All' ? projectsData : projectsData.filter((p) => p.category === filter);

  return (
    <main className="min-h-screen bg-[var(--background)] pt-32 pb-24">
      <div className="container mx-auto px-6 max-w-7xl">
        <Link 
          href="/"
          className="inline-flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--accent)] mb-16 transition-all group font-heading text-xl font-bold"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" strokeWidth={3} />
          <span>Back Home</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h1 className="font-heading text-6xl md:text-8xl font-bold text-[var(--foreground)] mb-8 -rotate-1">
            Project <span className="text-[var(--accent)]">Archive.</span>
          </h1>
          <p className="text-xl md:text-2xl text-[var(--foreground)] leading-relaxed max-w-2xl">
            A comprehensive collection of digital products and engineering solutions crafted with absolute focus on precision and playfulness.
          </p>
        </motion.div>

        <div className="mb-16 flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 font-heading text-lg font-bold transition-all border-2 ${
                filter === cat
                  ? 'bg-[var(--accent)] text-white border-[var(--border)] rotate-1'
                  : 'bg-white text-[var(--foreground)] border-[var(--border)] hover:bg-[var(--post-it)]'
              } wobbly shadow-hard`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </main>
  );
}
