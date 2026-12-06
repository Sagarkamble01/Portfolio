import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { MagneticButton, RevealSection, SectionHeader } from './MotionPrimitives';

const initialForm = {
  name: '',
  email: '',
  projectType: portfolioData.contact.projectTypes[0],
  budget: portfolioData.contact.budgetRanges[1],
  message: '',
};

export default function Contact() {
  const { profile, contact } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedMode, setSubmittedMode] = useState(null); // 'live' | 'demo' | null
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      nextErrors.message =
        'Please share a brief overview of your project (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);

    try {
      /**
       * FORMSPREE SETUP:
       * Set `contact.formspreeEndpoint` in `src/data/portfolio.js` to your Formspree URL
       * (e.g. "https://formspree.io/f/xxxxxxxx").
       * Alternatively, you can swap this fetch block for EmailJS (`emailjs.send(...)`).
       */
      if (contact.formspreeEndpoint) {
        const res = await fetch(contact.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });
        if (!res.ok) {
          throw new Error('Form submission failed');
        }
        setSubmittedMode('live');
      } else {
        await new Promise((resolve) => setTimeout(resolve, 450));
        setSubmittedMode('demo');
      }

      setFormData(initialForm);
      setErrors({});
    } catch {
      setSubmitError(
        `Unable to submit right now. Please email me directly at ${profile.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let’s Build Something Reliable"
          subtitle="Have a web application, REST API, or ERPNext task in mind? Send a message and I will respond promptly."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info Column */}
          <RevealSection className="space-y-5 lg:col-span-5">
            <div className="glass-card-elevated rounded-3xl p-6 sm:p-8">
              <h3 className="font-heading text-xl font-bold text-espresso">
                Direct Contact
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Open to freelance projects and contract collaborations across the US, UK,
                Europe, the Middle East, and Australia.
              </p>

              <div className="gold-hairline my-6" aria-hidden="true" />

              <div className="space-y-4">
                {/* Email Card */}
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-sand bg-pearl/85 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-ivory text-gold-deep">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] font-medium text-mocha uppercase">
                        Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate text-sm font-semibold text-espresso hover:text-gold-deep"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-sand bg-ivory px-3 py-1.5 font-mono text-xs font-medium text-espresso transition-colors hover:border-gold hover:bg-champagne-beige"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-taupe" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="flex items-center gap-3 rounded-2xl border border-sand bg-pearl/85 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/40 bg-ivory text-gold-deep">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-medium text-mocha uppercase">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-espresso">
                      {profile.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Placeholders: Book a Call & LinkedIn */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href={profile.bookCallUrl}
                  onClick={() => {
                    document.getElementById('contact-name')?.focus();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-gold/55 bg-ivory px-4 py-3 text-sm font-semibold text-espresso transition-all hover:border-gold hover:bg-champagne-beige hover:shadow-[var(--shadow-gold-hover)]"
                >
                  <Calendar className="h-4 w-4 text-gold-deep" aria-hidden="true" />
                  Book a Call
                </a>

                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={profile.linkedinLabel}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-sand bg-pearl px-4 py-3 text-sm font-semibold text-espresso transition-all hover:border-gold hover:bg-ivory"
                >
                  <Linkedin className="h-4 w-4 text-mocha" aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
              <p className="mt-3 text-center font-mono text-[11px] text-taupe">
                Placeholders ready &mdash; update LinkedIn &amp; Calendly links in{' '}
                <code>src/data/portfolio.js</code>
              </p>
            </div>
          </RevealSection>

          {/* Right Form Column */}
          <RevealSection delay={0.08} className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-9">
              <AnimatePresence mode="wait">
                {submittedMode ? (
                  <motion.div
                    key="form-success"
                    initial={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    {/* Success state strictly in metallic gold & ivory */}
                    <motion.div
                      initial={shouldReduceMotion ? false : { scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                      className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-gold/60 bg-ivory text-gold-deep shadow-[var(--shadow-soft)]"
                    >
                      <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-bold text-espresso">
                      Message Ready!
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-body sm:text-base">
                      {submittedMode === 'live'
                        ? 'Thank you for reaching out. Your project inquiry has been sent and I will get back to you shortly.'
                        : 'Validation passed! Connect your Formspree endpoint in src/data/portfolio.js to receive live submissions, or send directly via email.'}
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSubmittedMode(null)}
                        className="rounded-full border border-sand bg-ivory px-5 py-2.5 text-sm font-semibold text-espresso transition-colors hover:border-gold hover:bg-champagne-beige"
                      >
                        Send Another Message
                      </button>
                      <a
                        href={`mailto:${profile.email}`}
                        className="btn-gold-metallic rounded-full px-5 py-2.5 text-sm font-semibold"
                      >
                        Open Email App
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="contact-form"
                    noValidate
                    onSubmit={handleSubmit}
                    initial={shouldReduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Name */}
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-1.5 block text-sm font-semibold text-espresso"
                        >
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'error-name' : undefined}
                          placeholder="Alex Morgan"
                          className={`w-full rounded-2xl border bg-pearl/90 px-4 py-3 text-sm text-espresso placeholder:text-taupe focus:border-gold focus:outline-none ${
                            errors.name ? 'border-mocha' : 'border-sand'
                          }`}
                        />
                        {errors.name && (
                          <p
                            id="error-name"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-mocha"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-1.5 block text-sm font-semibold text-espresso"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          placeholder="alex@company.com"
                          className={`w-full rounded-2xl border bg-pearl/90 px-4 py-3 text-sm text-espresso placeholder:text-taupe focus:border-gold focus:outline-none ${
                            errors.email ? 'border-mocha' : 'border-sand'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-mocha"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      {/* Project Type */}
                      <div>
                        <label
                          htmlFor="contact-project-type"
                          className="mb-1.5 block text-sm font-semibold text-espresso"
                        >
                          Project Type
                        </label>
                        <select
                          id="contact-project-type"
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-sand bg-pearl/90 px-4 py-3 text-sm text-espresso focus:border-gold focus:outline-none"
                        >
                          {contact.projectTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Budget Range */}
                      <div>
                        <label
                          htmlFor="contact-budget"
                          className="mb-1.5 block text-sm font-semibold text-espresso"
                        >
                          Budget Range (USD)
                        </label>
                        <select
                          id="contact-budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                          className="w-full rounded-2xl border border-sand bg-pearl/90 px-4 py-3 text-sm text-espresso focus:border-gold focus:outline-none"
                        >
                          {contact.budgetRanges.map((range) => (
                            <option key={range} value={range}>
                              {range}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-1.5 block text-sm font-semibold text-espresso"
                      >
                        Project Details
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'error-message' : undefined}
                        placeholder="Tell me about your product, goals, timeline, and preferred stack..."
                        className={`w-full resize-y rounded-2xl border bg-pearl/90 px-4 py-3 text-sm text-espresso placeholder:text-taupe focus:border-gold focus:outline-none ${
                          errors.message ? 'border-mocha' : 'border-sand'
                        }`}
                      />
                      {errors.message && (
                        <p
                          id="error-message"
                          role="alert"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-mocha"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.message}
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <p
                        role="alert"
                        className="flex items-center gap-2 rounded-2xl border border-mocha/55 bg-champagne-beige/80 px-4 py-3 text-sm font-medium text-mocha"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        {submitError}
                      </p>
                    )}

                    <MagneticButton
                      type="submit"
                      disabled={submitting}
                      className="btn-gold-metallic inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-65 sm:w-auto sm:text-base"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {submitting ? 'Sending Message...' : 'Send Project Inquiry'}
                    </MagneticButton>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
