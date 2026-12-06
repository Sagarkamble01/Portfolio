import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Database,
  Layers,
  LayoutGrid,
  Server,
  Workflow,
  Wrench,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  RevealSection,
  SectionHeader,
  StaggerGrid,
  StaggerItem,
  TiltCard,
} from './MotionPrimitives';

const serviceIconMap = {
  LayoutGrid,
  Server,
  Layers,
  Workflow,
  Database,
  Wrench,
};

function ApiFlowShowcase() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <RevealSection className="mt-14">
      <div className="glass-card-elevated mx-auto max-w-4xl rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Client Node */}
          <div className="flex w-full items-center gap-3 rounded-2xl border border-sand bg-pearl/85 px-4 py-3 md:w-auto">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sand bg-ivory font-mono text-xs font-bold text-espresso">
              UI
            </span>
            <div>
              <p className="font-mono text-xs font-semibold text-espresso">
                React Client
              </p>
              <p className="font-mono text-[11px] text-taupe">
                GET /api/projects
              </p>
            </div>
          </div>

          {/* Animated Metallic Gold Request/Response Connector */}
          <div className="relative flex w-full flex-1 flex-col items-center gap-2 px-2">
            <span className="rounded-full border border-sand bg-ivory px-3 py-0.5 font-mono text-[11px] font-medium text-gold-deep">
              JSON over HTTPS
            </span>

            <div className="relative flex h-6 w-full items-center">
              <div className="w-full border-t border-dashed border-gold/60" />
              {!shouldReduceMotion ? (
                <motion.span
                  aria-hidden="true"
                  animate={{ left: ['4%', '92%', '4%'] }}
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className="absolute top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border-2 border-pearl shadow-xs"
                  style={{ background: 'var(--gold-gradient)' }}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-pearl bg-gold"
                />
              )}
            </div>

            <span className="font-mono text-[11px] text-taupe">
              Validated &bull; Serialized &bull; Cached
            </span>
          </div>

          {/* API Response Node */}
          <div className="flex w-full items-center gap-3 rounded-2xl border border-gold/45 bg-ivory/85 px-4 py-3 md:w-auto">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold/55 text-espresso"
              style={{ background: 'var(--gold-gradient)' }}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono text-xs font-semibold text-espresso">
                200 OK
              </p>
              <p className="font-mono text-[11px] text-mocha">
                Java / Python REST API
              </p>
            </div>
          </div>
        </div>
      </div>
    </RevealSection>
  );
}

export default function Services() {
  const { services } = portfolioData;

  return (
    <section id="services" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Freelance Services"
          title="How I Can Help Your Team"
          subtitle="Clear deliverables, dependable APIs, and polished user interfaces built for startups and growing businesses worldwide."
        />

        <StaggerGrid className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = serviceIconMap[service.icon] || Layers;
            return (
              <StaggerItem key={service.id}>
                <TiltCard maxTilt={4} className="h-full">
                  <article className="glass-card group flex h-full flex-col justify-between rounded-3xl p-6 transition-all duration-300 hover:border-gold/65 hover:shadow-[var(--shadow-gold-hover)] sm:p-8">
                    <div>
                      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/35 bg-ivory text-gold-deep transition-all duration-300 group-hover:scale-105 group-hover:border-gold">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-lg font-bold text-espresso sm:text-xl">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-body">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="gold-hairline mb-4" aria-hidden="true" />
                      <div className="flex flex-wrap gap-2">
                        {service.deliverables.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-sand bg-pearl px-3 py-1 font-mono text-[11px] font-medium text-mocha"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Animated API Request/Response Visual */}
        <ApiFlowShowcase />
      </div>
    </section>
  );
}
