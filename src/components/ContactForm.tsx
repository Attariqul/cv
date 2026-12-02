'use client';

import { useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { NERIUM_PROFILE } from '@/data/profile';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const PROJECT_TYPES = [
  'Network Engineering (Cisco / LAN)',
  'Web App (Next.js / React)',
  'Mobile / Desktop App (Flutter)',
  'LAN Sync / Security Architecture',
  'VS Code Extension / CLI Tool'
];

const TIMELINE_OPTIONS = [
  '1–2 Weeks (Sprint)',
  '1 Month (MVP)',
  'Long-Term / Ongoing',
  'Consultation / Code Audit'
];

export function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please share a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const subject = `[Nerium CV Inquiry] ${projectType} — ${name.trim()}`;
    const body = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Project Type: ${projectType}`,
      `Scope / Timeline: ${timeline}`,
      '',
      'Project Brief:',
      message.trim()
    ].join('\n');

    const mailtoUrl = `mailto:${NERIUM_PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setSubmittedMailto(mailtoUrl);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    const text = `To: ${NERIUM_PROFILE.email}\nProject: ${projectType} (${timeline})\nFrom: ${name.trim()} <${email.trim()}>\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-amber-glow space-y-4 rounded-2xl p-5 sm:p-6"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex / Team Lead"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className="min-h-[44px] w-full rounded-xl border border-subtle bg-elevated px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1 text-xs font-medium text-rose-400"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@domain.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className="min-h-[44px] w-full rounded-xl border border-subtle bg-elevated px-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1 text-xs font-medium text-rose-400"
            >
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-type"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Project Type
          </label>
          <select
            id="contact-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-subtle bg-elevated px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {PROJECT_TYPES.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-timeline"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
          >
            Timeline / Scope
          </label>
          <select
            id="contact-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="min-h-[44px] w-full rounded-xl border border-subtle bg-elevated px-3.5 text-sm text-ink focus:border-accent focus:outline-none"
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
        >
          Project Details
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your project goals, stack, or security requirements..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className="w-full rounded-xl border border-subtle bg-elevated p-3.5 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
        />
        {errors.message && (
          <p
            id="contact-message-error"
            role="alert"
            className="mt-1 text-xs font-medium text-rose-400"
          >
            {errors.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="amber-pill-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-6 text-xs font-extrabold uppercase tracking-wider"
        >
          Send Message
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {submittedMailto && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-ink"
        >
          <p className="font-semibold text-emerald-300">
            Draft prepared for {NERIUM_PROFILE.email}.
          </p>
          <p className="mt-1 text-xs text-ink-secondary">
            Open your mail client directly or copy the brief to your clipboard.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={submittedMailto}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-500 px-3.5 text-xs font-bold text-canvas transition-opacity hover:opacity-90"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Open Email App
            </a>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-subtle bg-surface px-3.5 text-xs font-semibold text-ink hover:border-accent/50"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  Copy Brief
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
