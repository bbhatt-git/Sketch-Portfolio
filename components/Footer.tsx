'use client';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 bg-[var(--background)] border-t-[3px] border-dashed border-[var(--border)] relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            <div>
              <h3 className="font-heading text-5xl font-bold text-[var(--foreground)] mb-4 -rotate-2">
                Ready to create <br /> something extraordinary?
              </h3>
              <a href="#contact" className="inline-block font-heading text-2xl font-bold text-[var(--foreground)] border-[3px] border-[var(--border)] px-8 py-4 bg-[var(--accent)] text-white wobbly shadow-hard hover:bg-[var(--foreground)] transition-all">
                Let&apos;s talk
              </a>
            </div>

            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4">Navigation</h4>
                <ul className="space-y-2">
                  {['Home', 'Projects', 'About', 'Services'].map((item) => (
                    <li key={item}>
                      <a href={`#${item.toLowerCase()}`} className="text-xl text-[var(--foreground)] hover:text-[var(--accent)] hover:line-through transition-all">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-heading text-2xl font-bold text-[var(--foreground)] mb-4">Socials</h4>
                <ul className="space-y-2">
                  {['GitHub', 'LinkedIn', 'Facebook', 'Email'].map((social) => (
                    <li key={social}>
                      <a href="#" className="text-xl text-[var(--foreground)] hover:text-[var(--accent)] hover:line-through transition-all">
                        {social}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t-2 border-dashed border-[var(--border)] gap-4">
            <p className="text-lg text-[var(--foreground)]">
              &copy; {currentYear} Bhupesh Bhatt. All rights reserved.
            </p>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-heading text-xl font-bold text-[var(--foreground)] border-[2px] border-[var(--border)] px-4 py-2 bg-white wobbly shadow-hard hover:bg-[var(--post-it)] transition-all"
            >
              Back to top &uarr;
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
