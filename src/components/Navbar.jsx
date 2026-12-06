import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton } from './MotionPrimitives';

export default function Navbar() {
  const { profile, navLinks } = portfolioData;
  const [activeId, setActiveId] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navLinks]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-sand/85 bg-pearl/90 backdrop-blur-md shadow-[var(--shadow-soft)]'
          : 'bg-pearl/72 backdrop-blur-sm'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Editorial Monogram Logo with thin gold-gradient outline */}
        <a
          href="#home"
          className="group flex items-center gap-3 rounded-xl"
          aria-label={`${profile.name} — Back to top`}
        >
          <span
            className="inline-flex rounded-xl p-[1.5px] shadow-xs transition-transform duration-200 group-hover:scale-105"
            style={{ background: 'var(--gold-gradient)' }}
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-[10.5px] bg-ivory font-heading text-xs font-bold tracking-[0.14em] text-espresso">
              {profile.initials}
            </span>
          </span>
          <span className="hidden font-heading text-sm font-semibold tracking-tight text-espresso sm:inline-block">
            {profile.firstName}{' '}
            <span className="font-normal text-mocha">Kamble</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-espresso'
                      : 'text-body hover:text-gold-deep'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                      className="absolute right-3 bottom-0.5 left-3 h-[1.5px] rounded-full"
                      style={{ background: 'var(--gold-gradient)' }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <MagneticButton
            as="a"
            href="#contact"
            className="btn-gold-metallic hidden rounded-full px-5 py-2.5 text-sm font-semibold sm:inline-flex"
          >
            Hire Me
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sand bg-ivory text-espresso transition-colors hover:border-gold hover:bg-champagne-beige lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-sand/80 bg-pearl/95 backdrop-blur-md lg:hidden"
          >
            <ul className="space-y-1 px-4 pt-3 pb-5">
              {navLinks.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={handleLinkClick}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        isActive
                          ? 'border border-gold/45 bg-ivory text-espresso'
                          : 'text-body hover:bg-ivory hover:text-espresso'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="btn-gold-metallic block rounded-full px-5 py-2.5 text-center text-sm font-semibold"
                >
                  Hire Me
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
