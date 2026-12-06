import { Compass, Globe, MessageCircle, Rocket, Wrench } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  RevealSection,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
} from './MotionPrimitives';

const stepIcons = [MessageCircle, Compass, Wrench, Rocket];

export default function Process() {
  const { process } = portfolioData;

  return (
    <section id="process" className="bg-ivory/75 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="How I Work"
          title="A Clear, Client-Friendly Process"
          subtitle="Structured milestones and predictable communication for international teams and solo founders."
        />

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map((item, idx) => {
            const Icon = stepIcons[idx % stepIcons.length];
            return (
              <StaggerItem key={item.step}>
                <article className="glass-card group relative flex h-full flex-col rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[var(--shadow-gold-hover)]">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/40 bg-pearl text-gold-deep transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-2xl font-bold text-sand">
                      {item.step}
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-espresso">
                    {item.title}
                  </h3>
                  <div className="gold-hairline my-3" aria-hidden="true" />
                  <p className="text-sm leading-relaxed text-body">
                    {item.description}
                  </p>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* International Time-Zone & Communication Note */}
        <RevealSection className="mt-12">
          <div className="glass-card-elevated mx-auto flex max-w-4xl flex-col items-start gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/45 bg-ivory text-gold-deep">
              <Globe className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-heading text-base font-bold text-espresso sm:text-lg">
                Time-Zone-Friendly Collaboration for Global Clients
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-body sm:text-[15px]">
                {process.timezoneNote}
              </p>
            </div>
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
