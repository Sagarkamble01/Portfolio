import { motion, useReducedMotion } from 'framer-motion';
import { Award, Briefcase, GraduationCap } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionHeader } from './MotionPrimitives';

const typeConfig = {
  Experience: {
    icon: Briefcase,
    badgeClass: 'bg-pearl text-espresso border-gold/55',
    dotClass: 'bg-gold',
  },
  Education: {
    icon: GraduationCap,
    badgeClass: 'bg-ivory text-mocha border-sand',
    dotClass: 'bg-mocha',
  },
  Certification: {
    icon: Award,
    badgeClass: 'bg-champagne-beige/75 text-espresso border-gold-light',
    dotClass: 'bg-gold-deep',
  },
};

export default function Experience() {
  const { timeline } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="experience" className="py-20 sm:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Background"
          title="Experience, Education &amp; Certifications"
          subtitle="Industry backend internship experience, academic foundation, and verified Java training."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Animated Vertical Metallic Gold Line */}
          <motion.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute top-2 bottom-2 left-2.5 w-[1.5px] origin-top sm:left-4"
            style={{
              background:
                'linear-gradient(180deg, #8F6B1F 0%, #D9BC73 35%, #B8913A 70%, #DCCFB8 100%)',
            }}
          />

          <div className="space-y-8">
            {timeline.map((item, idx) => {
              const config = typeConfig[item.type] || typeConfig.Experience;
              const Icon = config.icon;

              return (
                <motion.article
                  key={`${item.title}-${idx}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Gold Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[22px] flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-pearl shadow-xs sm:-left-[31px] ${config.dotClass}`}
                  />

                  <div className="glass-card rounded-3xl p-6 transition-all duration-300 hover:border-gold/60 hover:shadow-[var(--shadow-gold-hover)] sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs font-semibold ${config.badgeClass}`}
                        >
                          <Icon className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                          {item.type}
                        </span>
                        <span className="font-mono text-xs font-medium text-taupe">
                          {item.period}
                        </span>
                      </div>

                      {item.badge && (
                        <span className="rounded-full border border-gold/40 bg-ivory px-3 py-1 font-mono text-xs font-semibold text-gold-deep">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3.5 font-heading text-xl font-bold text-espresso">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-mocha sm:text-base">
                      {item.organization}
                    </p>

                    <div className="gold-hairline my-4" aria-hidden="true" />

                    <ul className="space-y-2">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-body sm:text-[15px]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
