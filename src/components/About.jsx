import { Award, Briefcase, Code2, Globe2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  AnimatedCounter,
  RevealSection,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

const counterIcons = [Code2, Award, Briefcase, Globe2];

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About Me"
          title={about.heading}
          subtitle="Reliable backend engineering meets thoughtful, accessible React interfaces."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Frosted White Editorial Narrative Card */}
          <RevealSection className="glass-card rounded-3xl p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-body sm:text-[17px]">
              {about.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="gold-hairline mt-7" aria-hidden="true" />

            <div className="mt-6 flex flex-wrap gap-3">
              <span className="rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-xs font-semibold text-espresso">
                MCA (2025) &bull; CGPA 8.21
              </span>
              <span className="rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-xs font-semibold text-mocha">
                BSc (2023) &bull; CGPA 8.81
              </span>
              <span className="rounded-full border border-gold/45 bg-pearl px-3.5 py-1.5 text-xs font-semibold text-gold-deep">
                ACISM Software Intern
              </span>
            </div>
          </RevealSection>

          {/* Factual Resume Counters */}
          <StaggerGrid className="grid grid-cols-2 gap-4 lg:col-span-5">
            {about.counters.map((item, idx) => {
              const Icon = counterIcons[idx % counterIcons.length];
              return (
                <StaggerItem key={item.label}>
                  <div className="glass-card-elevated flex h-full flex-col justify-between rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/65 hover:shadow-[var(--shadow-gold-hover)]">
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gold/35 bg-ivory text-gold-deep">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-heading text-3xl font-extrabold text-espresso sm:text-4xl">
                        <AnimatedCounter value={item.value} suffix={item.suffix} />
                      </div>
                      <p className="mt-1 text-sm font-semibold text-espresso">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-xs text-taupe">{item.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
