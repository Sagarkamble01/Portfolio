import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Layers, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from './MotionPrimitives';

function ProjectModal({ project, onClose }) {
  const shouldReduceMotion = useReducedMotion();
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/25 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-gold/55 bg-pearl p-6 shadow-[var(--shadow-card)] sm:p-9"
          >
            <div className="flex items-start justify-between gap-4 pb-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1 font-mono text-xs font-medium text-mocha">
                  {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-3 font-heading text-2xl font-bold text-espresso sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-gold-deep">
                  Role: {project.role}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-sand bg-ivory text-espresso transition-colors hover:border-gold hover:bg-champagne-beige"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="gold-hairline" aria-hidden="true" />

            <div className="mt-6 space-y-6">
              <div>
                <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-gold-deep uppercase">
                  Overview
                </h4>
                <p className="mt-2 text-base leading-relaxed text-body">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-gold-deep uppercase">
                  Key Implementation Highlights
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.highlights.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-body sm:text-base"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-heading text-xs font-semibold tracking-[0.14em] text-gold-deep uppercase">
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-sand bg-ivory px-3.5 py-1 font-mono text-xs font-medium text-espresso"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-sand bg-ivory/90 px-4 py-3.5">
                <span className="inline-flex items-center gap-2 text-xs font-semibold text-mocha sm:text-sm">
                  <Clock className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  {project.statusNote}
                </span>
                <a
                  href="#contact"
                  onClick={onClose}
                  className="btn-gold-metallic inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
                >
                  Discuss a Similar Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="bg-ivory/75 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Real-world applications built with React, Vite, REST APIs, Python, Java, and MySQL."
        />

        <StaggerGrid className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {projects.map((project, idx) => (
            <StaggerItem key={project.id}>
              <TiltCard maxTilt={4} className="h-full">
                <article className="glass-card-elevated group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-gold/65 hover:shadow-[var(--shadow-gold-hover)] sm:p-8">
                  {/* Editorial Ivory & Gold Plate */}
                  <div
                    aria-hidden="true"
                    className={`mb-6 flex h-36 items-center justify-between rounded-2xl border border-sand p-5 ${
                      idx % 2 === 0
                        ? 'bg-gradient-to-br from-pearl via-ivory to-champagne-beige'
                        : 'bg-gradient-to-br from-ivory via-champagne-beige to-gold-light/25'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-xs font-medium tracking-widest text-gold-deep">
                        0{idx + 1} / PROJECT
                      </span>
                      <p className="mt-1 font-heading text-lg font-bold text-espresso">
                        {project.category}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/45 bg-pearl text-gold-deep shadow-xs transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
                      <Layers className="h-5 w-5" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-heading text-2xl font-bold text-espresso">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body sm:text-base">
                      {project.shortDescription}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-sand bg-pearl px-3 py-1 font-mono text-xs font-medium text-mocha"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer / Hover Reveal Action */}
                  <div className="mt-7">
                    <div className="gold-hairline mb-5" aria-hidden="true" />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3 py-1 font-mono text-xs font-medium text-mocha">
                        <Clock className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                        {project.statusNote}
                      </span>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="btn-gold-metallic inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold sm:text-sm"
                      >
                        View Details
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
