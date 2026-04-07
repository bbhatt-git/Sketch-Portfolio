'use client';

import { motion } from 'framer-motion';

const skills = {
  Frontend: ['React', 'Next.js', 'Vite', 'TypeScript', 'Tailwind CSS', 'HTML/CSS'],
  Backend: ['Node.js', 'Python', 'PHP', 'MySQL', 'MongoDB', 'Firebase'],
  Tools: ['Git', 'Docker', 'Linux', 'REST APIs', 'GraphQL'],
  Design: ['Figma', 'Adobe CC', 'UI/UX', 'Wireframing'],
  Mobile: ['Flutter', 'React Native', 'PWA'],
  Other: ['AI/ML Basics', 'C', 'C++', 'Java'],
};

export default function About() {
  return (
    <section id="about" className="py-20 bg-[var(--background)]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative mb-16 text-center">
            <h2 className="font-heading text-5xl md:text-7xl font-bold text-[var(--foreground)] rotate-1 inline-block relative z-10">
              About Me
            </h2>
            <svg className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-48 h-6 text-[var(--border)] -z-10" viewBox="0 0 200 20" preserveAspectRatio="none">
              <path d="M0,10 Q50,20 100,5 T150,15 T200,10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Narrative Column */}
            <div className="lg:col-span-5 space-y-8">
              <h3 className="font-heading text-4xl font-bold text-[var(--foreground)]">Engineering with Purpose</h3>
              <div className="bg-white border-[3px] border-[var(--border)] p-8 wobbly shadow-hard rotate-1">
                <p className="text-xl text-[var(--foreground)] leading-relaxed mb-6">
                  I&apos;m Bhupesh, and for me, coding has never been about checking boxes for a degree or filling up my resume. It&apos;s born from a genuine curiosity to build things from scratch and understand exactly how the gears turn.
                </p>
                <p className="text-xl text-[var(--foreground)] leading-relaxed mb-6">
                  I&apos;m not here to claim I have all the answers. In fact, most of my days are spent diving into documentation, brainstorming with AI, and chasing down stack trace errors until the logic finally clicks.
                </p>
                <p className="text-xl text-[var(--foreground)] leading-relaxed">
                  I don&apos;t wait for a syllabus to tell me what&apos;s next. If I&apos;m curious about a technology, I build with it. No shortcuts—just doing, breaking, and fixing until it makes sense. These projects aren&apos;t just &ldquo;portfolio pieces&rdquo;; they&apos;re the real, functional results of that obsession.
                </p>
              </div>
              <blockquote className="text-2xl font-heading font-bold text-[var(--accent)] italic rotate-[-1deg]">
                &ldquo;I don&apos;t jut code for Fun. But for sth. Meaningful.&rdquo;
              </blockquote>
              <a href="#" className="inline-block font-heading text-xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-6 py-3 bg-[var(--post-it)] wobbly shadow-hard hover:bg-[var(--accent)] hover:text-white transition-all">
                View full résumé
              </a>
            </div>

            {/* Skills Column */}
            <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 content-start">
              {Object.entries(skills).map(([category, items], index) => (
                <motion.div 
                  key={category}
                  className="bg-white border-[3px] border-[var(--border)] p-6 wobbly shadow-hard h-full"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4">{category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span key={item} className="text-lg font-bold px-3 py-1 bg-[var(--post-it)] border-2 border-[var(--border)] wobbly">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
