'use client';

import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { NERIUM_PROFILE, type ProjectCategory } from '@/data/profile';
import { ProjectMockup } from './ProjectMockup';

type FilterOption = 'All' | ProjectCategory;

const FILTERS: FilterOption[] = ['All', 'Mobile & Desktop', 'Web', 'Dev Tools'];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');

  const visibleProjects =
    activeFilter === 'All'
      ? NERIUM_PROFILE.projects
      : NERIUM_PROFILE.projects.filter((p) => p.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Featured Projects
          </p>
          <h2
            id="projects-heading"
            className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl"
          >
            Some of My Recent Work
          </h2>
        </div>

        <a
          href={NERIUM_PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-full border border-subtle bg-surface px-5 text-xs font-bold uppercase tracking-wider text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent md:self-auto"
        >
          View All on GitHub
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <div
        role="group"
        aria-label="Filter projects by category"
        className="no-print mt-6 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[44px] rounded-full border px-4 text-xs font-bold tracking-wide transition-colors ${
                isActive
                  ? 'border-accent bg-accent text-canvas'
                  : 'border-subtle bg-surface text-ink-secondary hover:border-accent/40 hover:text-ink'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="card-amber-glow flex flex-col justify-between rounded-2xl p-5 sm:p-6"
          >
            <div>
              <ProjectMockup id={project.id} />

              <div className="mt-5 flex items-start justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
                    {project.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-ink">
                    {project.title}
                  </h3>
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.title} repository on GitHub`}
                  className="no-print inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-subtle bg-elevated text-ink-secondary transition-colors hover:border-accent/50 hover:text-accent"
                >
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {project.summary}
              </p>

              <ul className="mt-4 space-y-1.5">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-ink-muted"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-subtle/80 pt-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-subtle bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-ink-secondary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
