import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin, MessageSquare, Terminal } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

function useTypingRole(roles, shouldReduceMotion) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(shouldReduceMotion ? roles[0].length : 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) {
      setCharIdx(roles[0].length);
      return;
    }

    const currentRole = roles[roleIdx];
    let timeout;

    if (!deleting && charIdx < currentRole.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 65);
    } else if (!deleting && charIdx === currentRole.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 36);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx, roles, shouldReduceMotion]);

  return shouldReduceMotion ? roles[0] : roles[roleIdx].slice(0, charIdx);
}

function renderSyntaxLine(line) {
  if (!line.trim()) return <span>&nbsp;</span>;

  // Annotations in antique/deep gold & mocha
  if (line.trim().startsWith('@')) {
    const match = line.match(/^(\s*)(@\w+)(.*)$/);
    if (match) {
      return (
        <>
          <span>{match[1]}</span>
          <span className="font-semibold text-gold-deep">{match[2]}</span>
          <span className="text-mocha">{match[3]}</span>
        </>
      );
    }
  }

  // Strictly gold-deep, mocha, taupe, espresso tokens
  const tokens = line.split(
    /(\b(?:public|class|private|final|return|String)\b|"[^"]*")/g
  );
  return tokens.map((token, idx) => {
    if (!token) return null;
    if (['public', 'class', 'private', 'final', 'return'].includes(token)) {
      return (
        <span key={idx} className="font-semibold text-gold-deep">
          {token}
        </span>
      );
    }
    if (token === 'String') {
      return (
        <span key={idx} className="font-medium text-mocha">
          {token}
        </span>
      );
    }
    if (token.startsWith('"') && token.endsWith('"')) {
      return (
        <span key={idx} className="text-taupe">
          {token}
        </span>
      );
    }
    return (
      <span key={idx} className="text-espresso">
        {token}
      </span>
    );
  });
}

function TypingCodeCard() {
  const { heroCodeSnippet } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const fullText = heroCodeSnippet.lines.join('\n');
  const [charCount, setCharCount] = useState(
    shouldReduceMotion ? fullText.length : 0
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setCharCount(fullText.length);
      return;
    }
    if (charCount >= fullText.length) return;

    const timer = setTimeout(() => {
      setCharCount((prev) => Math.min(prev + 2, fullText.length));
    }, 24);
    return () => clearTimeout(timer);
  }, [charCount, fullText.length, shouldReduceMotion]);

  const visibleLines = fullText.slice(0, charCount).split('\n');

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.25 }}
      className="glass-card-elevated mt-9 overflow-hidden rounded-2xl"
      aria-label="Sample Java REST Controller code snippet"
    >
      {/* Editorial Light Editor Header */}
      <div className="flex items-center justify-between border-b border-sand/85 bg-ivory/80 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-gold" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold-light" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand" aria-hidden="true" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-xs font-medium text-espresso">
            <Terminal className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            {heroCodeSnippet.filename}
          </span>
        </div>
        <span className="hidden rounded-full border border-sand bg-pearl px-2.5 py-0.5 font-mono text-[11px] font-medium text-mocha sm:inline-block">
          {heroCodeSnippet.language}
        </span>
      </div>

      {/* Light Pearl Code Surface */}
      <pre className="overflow-x-auto bg-pearl/80 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        <code>
          {visibleLines.map((line, i) => (
            <div key={i} className="flex">
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-5 shrink-0 select-none text-right text-taupe"
              >
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {renderSyntaxLine(line)}
                {i === visibleLines.length - 1 &&
                  charCount < fullText.length &&
                  !shouldReduceMotion && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse bg-gold align-middle"
                    />
                  )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </motion.div>
  );
}

const chipPositions = [
  'top-10 -left-4 sm:-left-7',
  'top-24 -right-3 sm:-right-7',
  'bottom-28 -left-5 sm:-left-8',
  'bottom-14 -right-3 sm:-right-6',
  '-bottom-3 left-1/2 -translate-x-1/2',
];

export default function Hero() {
  const { profile, heroChips } = portfolioData;
  const shouldReduceMotion = useReducedMotion();
  const typedRole = useTypingRole(profile.typingRoles, shouldReduceMotion);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28 lg:pt-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Availability Badge with metallic gold pulsing indicator */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-white/65 px-4 py-1.5 text-xs font-semibold text-espresso shadow-[var(--shadow-soft)] backdrop-blur-md sm:text-sm">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold-light opacity-85" />
                  )}
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
                </span>
                {profile.availabilityText}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-sand bg-ivory px-3.5 py-1.5 text-xs font-medium text-mocha">
                <MapPin className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                {profile.location}
              </span>
            </motion.div>

            {/* Name with brushed metallic gold headline shimmer */}
            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="font-heading text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]"
            >
              Hi, I&apos;m{' '}
              <span className="gold-text-shimmer drop-shadow-[0_1px_0_rgba(58,44,37,0.1)]">
                {profile.name}
              </span>
            </motion.h1>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="mt-4 flex min-h-[2.25rem] items-center gap-3 font-heading text-xl font-semibold text-mocha sm:text-2xl"
              aria-live="polite"
            >
              <span
                aria-hidden="true"
                className="h-[1.5px] w-7 shrink-0"
                style={{ background: 'var(--gold-gradient)' }}
              />
              <span>{typedRole}</span>
              {!shouldReduceMotion && (
                <span
                  aria-hidden="true"
                  className="inline-block h-6 w-0.5 animate-pulse bg-gold"
                />
              )}
            </motion.div>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-5 max-w-xl text-base leading-relaxed text-body sm:text-lg"
            >
              {profile.valueProposition}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.26 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="a"
                href="#projects"
                className="btn-gold-metallic inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold sm:text-base"
              >
                View My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-sand bg-white/65 px-7 py-3.5 text-sm font-semibold text-espresso backdrop-blur-md transition-all hover:border-gold hover:bg-ivory hover:shadow-[var(--shadow-gold-hover)] sm:text-base"
              >
                <MessageSquare className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                Let&apos;s Talk
              </MagneticButton>
            </motion.div>

            {/* Light-Theme Typing Code Editor Card */}
            <TypingCodeCard />
          </div>

          {/* Right Column: Arch Frame with Thin Gold-Gradient Outline + Faint Offset Gold Frame */}
          <div className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:col-span-5 lg:max-w-md">
            {/* Subtle warm ivory & light-gold backdrop glow */}
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-gradient-to-tr from-ivory via-champagne-beige to-gold-light/25 opacity-85 blur-2xl"
            />

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative z-10 w-72 sm:w-80 lg:w-[21.5rem]"
            >
              {/* Faint offset gold frame behind */}
              <div
                aria-hidden="true"
                className="hero-arch-frame absolute top-4 -right-3.5 -bottom-3.5 left-3.5 border border-gold/40 bg-ivory/65 shadow-none"
              />

              {/* Thin metallic gold-gradient outline wrapping the arch photo frame */}
              <div
                className="hero-arch-frame relative p-[1.5px]"
                style={{ background: 'var(--gold-gradient)' }}
              >
                <div className="relative aspect-[3/3.75] overflow-hidden rounded-t-full rounded-b-[26.5px] bg-ivory">
                  <img
                    src={profile.heroImage}
                    alt={profile.heroImageAlt}
                    className="h-full w-full object-cover object-top mix-blend-multiply sepia-[0.06] contrast-[1.02]"
                    loading="eager"
                    decoding="async"
                  />
                  {/* Soft ivory vignette blending edges seamlessly into the ivory page */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ivory/55 via-transparent to-pearl/25"
                  />
                </div>
              </div>

              {/* Restrained Floating Code-Snippet Chips */}
              {heroChips.map((chip, index) => (
                <motion.div
                  key={chip.label}
                  title={chip.title}
                  aria-hidden="true"
                  animate={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: [0, index % 2 === 0 ? -6 : 6, 0],
                          x: [0, index % 2 === 0 ? 3 : -3, 0],
                        }
                  }
                  transition={{
                    duration: 4.5 + index * 0.6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: index * 0.25,
                  }}
                  className={`glass-card absolute z-20 rounded-xl border border-gold/35 px-3 py-1.5 font-mono text-xs font-semibold text-gold-deep ${chipPositions[index]}`}
                >
                  {chip.label}
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
