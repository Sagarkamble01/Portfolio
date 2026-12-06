import { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left"
      style={{
        scaleX: shouldReduceMotion ? scrollYProgress : scaleX,
        background: 'var(--gold-gradient)',
      }}
    />
  );
}

export function PageIntroOverlay() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(!shouldReduceMotion);

  useEffect(() => {
    if (shouldReduceMotion) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 620);
    return () => clearTimeout(timer);
  }, [shouldReduceMotion]);

  if (!visible || shouldReduceMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.48, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-pearl"
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1.02, opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="flex items-center gap-3 rounded-2xl border border-gold/50 bg-white/70 px-5 py-3 shadow-[var(--shadow-soft)]"
      >
        <span className="font-heading text-lg font-bold tracking-wider text-espresso">
          SLK
        </span>
        <span className="h-4 w-px bg-sand" />
        <span className="font-mono text-xs text-gold-deep">loading.portfolio()</span>
      </motion.div>
    </motion.div>
  );
}

export function BackgroundBlobs() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Top-left warm ivory ambient wash */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 22, -10, 0], y: [0, 16, -12, 0], scale: [1, 1.04, 0.98, 1] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-ivory/90 blur-3xl"
      />
      {/* Top-right soft champagne-gold sheen */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -20, 12, 0], y: [0, 18, -14, 0], scale: [1, 0.97, 1.04, 1] }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 -right-28 h-[28rem] w-[28rem] rounded-full bg-gold-light/18 blur-3xl"
      />
      {/* Mid-page soft champagne-beige wash */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, 16, -16, 0], y: [0, -20, 14, 0] }
        }
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[45%] left-[12%] h-80 w-80 rounded-full bg-champagne-beige/75 blur-3xl"
      />
      {/* Bottom-right warm ivory/gold glow */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : { x: [0, -18, 14, 0], y: [0, -16, 12, 0] }
        }
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-24 right-[10%] h-96 w-96 rounded-full bg-ivory/90 blur-3xl"
      />
    </div>
  );
}

export function CursorGlow() {
  const shouldReduceMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: -300, y: -300, active: false });

  useEffect(() => {
    if (shouldReduceMotion) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer) return;

    const handleMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY, active: true });
    };
    const handleLeave = () => {
      setCoords((prev) => ({ ...prev, active: false }));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerleave', handleLeave);
    };
  }, [shouldReduceMotion]);

  if (shouldReduceMotion || !coords.active) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden lg:block"
    >
      <div
        className="absolute h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-150 ease-out"
        style={{
          left: coords.x,
          top: coords.y,
          background:
            'radial-gradient(circle, rgba(217,188,115,0.20) 0%, rgba(234,223,203,0.12) 45%, rgba(251,248,243,0) 72%)',
        }}
      />
    </div>
  );
}
