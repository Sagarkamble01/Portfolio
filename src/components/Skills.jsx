import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Code2, Cpu, Database } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from './MotionPrimitives';

const categoryIcons = {
  Backend: Cpu,
  Frontend: Code2,
  'Database & Cloud': Database,
  'Tools & Engineering': Cloud,
};

function SkillProgressRing({ arc, index }) {
  const shouldReduceMotion = useReducedMotion();
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (arc / 100) * circumference;
  const gradientId = `goldRingGrad-${index}`;

  return (
    <svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      className="-rotate-90 shrink-0"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8F6B1F" />
          <stop offset="50%" stopColor="#D9BC73" />
          <stop offset="100%" stopColor="#9A7424" />
        </linearGradient>
      </defs>
      <circle
        cx="20"
        cy="20"
        r={radius}
        fill="none"
        stroke="var(--champagne-beige)"
        strokeWidth="3.5"
      />
      <motion.circle
        cx="20"
        cy="20"
        r={radius}
        fill="none"
        stroke={`url(#${gradientId})`}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={
          shouldReduceMotion
            ? { strokeDashoffset }
            : { strokeDashoffset: circumference }
        }
        whileInView={{ strokeDashoffset }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, delay: 0.08 * (index % 5), ease: 'easeOut' }}
      />
    </svg>
  );
}

export default function Skills() {
  const { skillGroups } = portfolioData;

  return (
    <section id="skills" className="bg-ivory/75 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Stack"
          title="Skills &amp; Technologies"
          subtitle="Core technologies from my resume, organized across backend services, frontend interfaces, databases, and engineering workflows."
        />

        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = categoryIcons[group.category] || Code2;
            return (
              <StaggerItem key={group.category}>
                <TiltCard maxTilt={3.5} className="h-full">
                  <div className="glass-card flex h-full flex-col rounded-3xl p-6 transition-shadow duration-300 hover:shadow-[var(--shadow-gold-hover)] sm:p-8">
                    <div className="mb-5 flex items-start justify-between gap-4 pb-4">
                      <div>
                        <h3 className="font-heading text-xl font-bold text-espresso">
                          {group.category}
                        </h3>
                        <p className="mt-1 text-sm text-body">{group.description}</p>
                      </div>
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-gold/40 bg-pearl text-gold-deep">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <div className="gold-hairline mb-5" aria-hidden="true" />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {group.skills.map((skill, idx) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-2xl border border-sand/80 bg-pearl/75 px-3.5 py-2.5 transition-colors hover:border-gold/65 hover:bg-ivory/85"
                        >
                          <SkillProgressRing arc={skill.ringArc} index={idx} />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-espresso">
                              {skill.name}
                            </p>
                            <p className="font-mono text-[11px] font-medium text-gold-deep">
                              {skill.level}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
