import { useState } from 'react';

export type ProjectCategory = 'fullstack' | 'frontend' | 'backend' | 'tools';
export type ProjectStatus = 'production' | 'open-source' | 'prototype';

export interface ProjectCardItem {
  slug: string;
  href: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  year: string;
  featured: boolean;
  status: ProjectStatus;
  metrics?: string;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}

export interface ProjectsGridLabels {
  filters: {
    all: string;
    fullstack: string;
    frontend: string;
    backend: string;
    tools: string;
  };
  viewCaseStudy: string;
  liveDemo: string;
  sourceCode: string;
  empty: string;
  statusLabels: Record<ProjectStatus, string>;
}

interface ProjectsGridProps {
  projects: ProjectCardItem[];
  labels: ProjectsGridLabels;
}

const CATEGORIES: Array<'all' | ProjectCategory> = [
  'all',
  'fullstack',
  'frontend',
  'backend',
  'tools',
];

export default function ProjectsGrid({ projects, labels }: ProjectsGridProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | ProjectCategory>('all');

  const filtered =
    activeCategory === 'all'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const countFor = (cat: 'all' | ProjectCategory) =>
    cat === 'all'
      ? projects.length
      : projects.filter((p) => p.category === cat).length;

  return (
    <div>
      <div
        role="tablist"
        aria-label="Project categories"
        className="mb-8 flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const count = countFor(category);
          if (category !== 'all' && count === 0) return null;
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                isActive
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300'
                  : 'border-white/[0.08] bg-zinc-900/50 text-zinc-400 hover:border-white/20 hover:text-zinc-200'
              }`}
            >
              <span>{labels.filters[category]}</span>
              <span
                className={`text-[11px] ${
                  isActive ? 'text-emerald-400/80' : 'text-zinc-600'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-zinc-500">
          {labels.empty}
        </p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="group relative flex flex-col justify-between rounded-xl border border-white/[0.08] bg-zinc-900/45 p-6 transition-all hover:border-white/20 hover:bg-zinc-900/75"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {labels.statusLabels[project.status]}
                  </span>
                  <span className="font-mono text-xs text-zinc-500">
                    {project.year}
                  </span>
                </div>

                <h3 className="text-lg font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-emerald-300">
                  <a href={project.href} className="focus:outline-none">
                    {project.title}
                  </a>
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                {project.metrics && (
                  <p className="mt-3 font-mono text-xs text-emerald-400/90">
                    ▸ {project.metrics}
                  </p>
                )}
              </div>

              <div className="mt-6">
                <ul className="mb-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-zinc-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                  <a
                    href={project.href}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-200 transition-colors hover:text-emerald-300"
                  >
                    <span>{labels.viewCaseStudy}</span>
                    <svg
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h14m-6-6 6 6-6 6"
                      />
                    </svg>
                  </a>

                  <div className="flex items-center gap-4">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-zinc-400 transition-colors hover:text-zinc-100"
                      >
                        <span>{labels.sourceCode}</span>
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 17 17 7M7 7h10v10"
                          />
                        </svg>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-mono text-xs text-emerald-400 transition-colors hover:text-emerald-300"
                      >
                        <span>{labels.liveDemo}</span>
                        <svg
                          className="h-3 w-3"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M7 17 17 7M7 7h10v10"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
