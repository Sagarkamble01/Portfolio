import { portfolioData } from '../data/portfolio';

export default function Footer() {
  const { profile, navLinks } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-ivory/85 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <span
                className="inline-flex rounded-lg p-[1.5px]"
                style={{ background: 'var(--gold-gradient)' }}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-[6.5px] bg-pearl font-heading text-[11px] font-bold tracking-wider text-espresso">
                  {profile.initials}
                </span>
              </span>
              <span className="font-heading text-base font-bold text-espresso">
                {profile.name}
              </span>
            </div>
            <p className="mt-2.5 max-w-md text-sm text-body">
              Full Stack Java, Python &amp; React Developer based in {profile.location}.
              Building clean APIs and responsive web apps for clients worldwide.
            </p>
          </div>

          <nav aria-label="Footer quick links" className="flex flex-wrap gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm font-medium text-body transition-colors hover:text-gold-deep"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="gold-hairline mt-8" aria-hidden="true" />

        <div className="mt-6 flex flex-col items-start justify-between gap-2 text-xs text-taupe sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-mocha">
            {profile.location} &bull; {profile.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
