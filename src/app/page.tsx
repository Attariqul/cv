import {
  ArrowRight,
  Clock,
  FolderGit2,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  UserCheck,
  User
} from 'lucide-react';
import { ContactForm } from '@/components/ContactForm';
import { Navbar } from '@/components/Navbar';
import { PrintCvButton } from '@/components/PrintCvButton';
import { ProjectsSection } from '@/components/ProjectsSection';
import { TechVectorIcon, WorldDotMap } from '@/components/TechIcons';
import { NERIUM_PROFILE, type ServiceItem } from '@/data/profile';

function ServiceIcon({ kind }: { kind: ServiceItem['icon'] }) {
  switch (kind) {
    case 'globe':
      return <Globe className="h-5 w-5 text-accent" aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className="h-5 w-5 text-accent" aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className="h-5 w-5 text-accent" aria-hidden="true" />;
    case 'terminal':
      return <Terminal className="h-5 w-5 text-accent" aria-hidden="true" />;
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-canvas"
      >
        Skip to main content
      </a>

      <Navbar />

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-subtle/60"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-24 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[120px]"
          />

          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-8 lg:px-8">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
                Hello, I&apos;m
              </div>

              <h1 className="mt-4 text-4xl font-black tracking-tight text-ink sm:text-5xl lg:text-6xl">
                {NERIUM_PROFILE.name}{' '}
                <span className="bg-gradient-to-r from-accent via-amber-400 to-accent-strong bg-clip-text text-transparent">
                  .
                </span>
              </h1>

              <p className="mt-3 text-lg font-semibold text-ink-secondary sm:text-xl">
                {NERIUM_PROFILE.role}{' '}
                <span className="font-mono text-accent" aria-hidden="true">
                  |
                </span>
              </p>

              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
                {NERIUM_PROFILE.bio}
              </p>

              <div className="no-print mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="amber-pill-cta inline-flex min-h-[48px] items-center gap-2 rounded-full px-7 text-xs font-extrabold uppercase tracking-wider"
                >
                  Hire Me
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#projects"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-subtle bg-surface px-6 text-xs font-bold uppercase tracking-wider text-ink transition-colors hover:border-accent/50 hover:text-accent"
                >
                  View My Work
                  <FolderGit2 className="h-4 w-4 text-accent" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                  <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  {NERIUM_PROFILE.availability}
                </div>
              </div>

              <div className="no-print mt-5 flex flex-wrap items-center gap-2.5">
                <a
                  href={NERIUM_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nerium GitHub profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Github className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={NERIUM_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nerium LinkedIn profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={NERIUM_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Nerium Instagram profile"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${NERIUM_PROFILE.email}`}
                  aria-label="Send email to Nerium"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Hero Right Visual Frame with Glowing Amber Orbital Ring */}
            <div className="relative mx-auto flex w-full max-w-[360px] flex-col items-center justify-center sm:max-w-[400px] lg:col-span-5">
              <div className="relative flex aspect-square w-full items-center justify-center">
                <div
                  aria-hidden="true"
                  className="hero-orbital-ring animate-pulse-slow absolute inset-0 rounded-full border border-accent/35 shadow-[0_0_80px_rgba(245,158,11,0.22)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full border border-accent/20"
                />

                <div className="relative h-[82%] w-[82%] overflow-hidden rounded-full border-2 border-accent/55 bg-surface shadow-2xl">
                  <img
                    src={NERIUM_PROFILE.avatarSrc}
                    alt="Blue floral avatar for Nerium"
                    className="h-full w-full object-cover object-center"
                  />
                </div>

                {/* Floating tech chips positioned safely inside bounds for sm+ viewports */}
                <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-subtle bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-md absolute -right-2 top-8">
                  <TechVectorIcon id="cisco" />
                  <span>Cisco</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-subtle bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-md absolute -left-3 top-24">
                  <TechVectorIcon id="flutter" />
                  <span>Flutter</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-subtle bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-md absolute -left-2 bottom-16">
                  <TechVectorIcon id="nextjs" />
                  <span>Next.js</span>
                </div>
                <div className="hidden sm:flex items-center gap-1.5 rounded-xl border border-subtle bg-surface/90 px-3 py-1.5 text-xs font-semibold text-ink shadow-lg backdrop-blur-md absolute -right-1 bottom-10">
                  <TechVectorIcon id="crypto" />
                  <span>CyberSec</span>
                </div>
              </div>

              {/* Clean mobile stack pill row (replaces corner chips under 640px to prevent overflow) */}
              <div className="mt-4 flex flex-wrap justify-center gap-2 sm:hidden">
                {(['Cisco', 'CyberSec', 'Flutter', 'Next.js'] as const).map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-full border border-subtle bg-surface px-3 py-1 font-mono text-[11px] font-semibold text-ink-secondary"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* 2. ABOUT ME */}
        <section
          id="about"
          aria-labelledby="about-heading"
          className="mx-auto max-w-6xl border-b border-subtle/60 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-accent">
                <span>About Me</span>
                <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
              </div>

              <h2
                id="about-heading"
                className="mt-2.5 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                {NERIUM_PROFILE.aboutHeading}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {NERIUM_PROFILE.aboutSummary}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {NERIUM_PROFILE.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="print-surface rounded-xl border border-subtle bg-surface p-4"
                  >
                    <div className="print-accent font-mono text-2xl font-extrabold text-accent">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs leading-snug text-ink-muted">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <PrintCvButton />
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="card-amber-glow rounded-2xl p-5 sm:p-6">
                <dl className="space-y-3.5 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-subtle bg-elevated">
                      <User className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        Pen Name
                      </dt>
                      <dd className="font-semibold text-ink">
                        {NERIUM_PROFILE.name} ({NERIUM_PROFILE.githubHandle})
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-subtle bg-elevated">
                      <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        Email
                      </dt>
                      <dd className="truncate font-semibold text-ink">
                        <a
                          href={`mailto:${NERIUM_PROFILE.email}`}
                          className="hover:text-accent"
                        >
                          {NERIUM_PROFILE.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-subtle bg-elevated">
                      <MapPin className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        Location
                      </dt>
                      <dd className="font-semibold text-ink">
                        {NERIUM_PROFILE.location}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-subtle bg-elevated">
                      <UserCheck className="h-4 w-4 text-accent" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                        Availability
                      </dt>
                      <dd className="font-semibold text-emerald-400">
                        {NERIUM_PROFILE.availability}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-5">
                  <WorldDotMap />
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-subtle/80 pt-3">
                  <span className="text-xs text-ink-muted">Digital Signature</span>
                  <span className="font-signature text-3xl text-accent">
                    {NERIUM_PROFILE.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WHAT I DO / SERVICES */}
        <section
          id="services"
          aria-labelledby="services-heading"
          className="mx-auto max-w-6xl border-b border-subtle/60 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
              What I Do
            </p>
            <h2
              id="services-heading"
              className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
            >
              My Services
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {NERIUM_PROFILE.services.map((service) => (
              <article
                key={service.id}
                className="card-amber-glow flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-accent/30 bg-elevated">
                    <ServiceIcon kind={service.icon} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {service.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="no-print mt-6 inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent transition-opacity hover:opacity-80"
                >
                  Discuss This
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* 4. SKILLS & TECHNOLOGIES */}
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="mx-auto max-w-6xl border-b border-subtle/60 px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                My Expertise
              </p>
              <h2
                id="skills-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Skills &amp; Technologies
              </h2>

              <div className="mt-7 space-y-5">
                {NERIUM_PROFILE.skillBars.map((skill) => (
                  <div key={skill.name}>
                    <div className="mb-1.5 flex items-center justify-between text-xs font-semibold sm:text-sm">
                      <span className="text-ink-secondary">{skill.name}</span>
                      <span className="font-mono text-accent">{skill.level}%</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-label={skill.name}
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      className="h-2 w-full overflow-hidden rounded-full bg-elevated"
                    >
                      <div
                        className="print-bar h-full rounded-full bg-gradient-to-r from-accent to-accent-strong"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                {NERIUM_PROFILE.techStack.map((tech) => (
                  <div
                    key={tech.id}
                    className="print-surface flex flex-col items-center justify-center rounded-xl border border-subtle bg-surface px-3 py-4 text-center transition-colors hover:border-accent/50 hover:bg-elevated"
                  >
                    <TechVectorIcon id={tech.id} />
                    <span className="mt-2.5 text-xs font-semibold text-ink-secondary">
                      {tech.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 5. FEATURED PROJECTS */}
        <ProjectsSection />

        {/* 6. CREDENTIALS & ENGINEERING HIGHLIGHTS */}
        <section
          id="highlights"
          aria-labelledby="highlights-heading"
          className="border-y border-subtle/60 bg-surface/35"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Credentials &amp; Track Record
              </p>
              <h2
                id="highlights-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Engineering Focus &amp; Highlights
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
              {NERIUM_PROFILE.credentials.map((item) => (
                <article
                  key={item.id}
                  className="card-amber-glow flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <Sparkles
                      className="h-5 w-5 text-accent"
                      aria-hidden="true"
                    />
                    <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-subtle/80 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm font-bold text-ink">{item.title}</h3>
                      <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs text-ink-muted">
                      {item.subtitle}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7. GET IN TOUCH */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                Get In Touch
              </p>
              <h2
                id="contact-heading"
                className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
              >
                Let&apos;s Build Something Amazing Together
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Have a project in mind, need a security-conscious full-stack
                build, or want to collaborate on software tools? Send a brief
                and I&apos;ll get back to you quickly.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${NERIUM_PROFILE.email}`}
                  className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5 transition-colors hover:border-accent/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Email
                    </div>
                    <div className="truncate text-sm font-semibold text-ink">
                      {NERIUM_PROFILE.email}
                    </div>
                  </div>
                </a>

                <a
                  href={NERIUM_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5 transition-colors hover:border-accent/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      GitHub
                    </div>
                    <div className="truncate text-sm font-semibold text-ink">
                      github.com/Attariqul
                    </div>
                  </div>
                </a>

                <a
                  href={NERIUM_PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5 transition-colors hover:border-accent/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      LinkedIn
                    </div>
                    <div className="truncate text-sm font-semibold text-ink">
                      {NERIUM_PROFILE.linkedinHandle}
                    </div>
                  </div>
                </a>

                <a
                  href={NERIUM_PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5 transition-colors hover:border-accent/50"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <Instagram className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Instagram
                    </div>
                    <div className="truncate text-sm font-semibold text-ink">
                      {NERIUM_PROFILE.instagramHandle}
                    </div>
                  </div>
                </a>

                <div className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Location
                    </div>
                    <div className="text-sm font-semibold text-ink">
                      {NERIUM_PROFILE.location}
                    </div>
                  </div>
                </div>

                <div className="flex min-h-[56px] items-center gap-3.5 rounded-xl border border-subtle bg-surface p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-accent">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                      Response Time
                    </div>
                    <div className="text-sm font-semibold text-ink">
                      {NERIUM_PROFILE.responseTime}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* 8. FOOTER */}
      <footer className="border-t border-subtle/80 bg-surface/40">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/40 bg-gradient-to-br from-accent to-accent-strong text-sm font-black text-canvas">
                N
              </span>
              <span className="text-base font-extrabold tracking-widest text-ink">
                {NERIUM_PROFILE.brand}
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-ink-muted">
              Building resilient offline-first software, encrypted LAN sync
              protocols, and modern web applications.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              <li>
                <a href="#about" className="hover:text-accent">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-accent">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
              Services
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-ink-secondary">
              {NERIUM_PROFILE.services.map((s) => (
                <li key={s.id}>{s.title}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">
              Connect
            </h3>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <a
                href={NERIUM_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nerium on GitHub"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={NERIUM_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nerium on LinkedIn"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={NERIUM_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Nerium on Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`mailto:${NERIUM_PROFILE.email}`}
                aria-label="Email Nerium"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-subtle bg-surface text-ink-secondary hover:border-accent/50 hover:text-accent"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-subtle/60">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-ink-muted sm:flex-row sm:px-6 lg:px-8">
            <span>© 2026 {NERIUM_PROFILE.name}. All rights reserved.</span>
            <span>Built with Next.js &amp; Tailwind CSS</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
