import React, { useState } from 'react';
import { selectedProjects } from '../data/portfolioData';
import { Github, ExternalLink, Trophy, Clock, CheckCircle2 } from 'lucide-react';

const filterOptions = [
  { id: 'all', label: 'All (4)' },
  { id: 'ai', label: 'AI & Automation' },
  { id: 'fullstack', label: 'Full-Stack & Web' },
  { id: 'android', label: 'Android' },
];

function StatusBadge({ badge }) {
  if (!badge) return null;
  if (badge.tone === 'emerald') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
        {badge.label.includes('1st') ? (
          <Trophy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        )}
        <span>{badge.label}</span>
      </span>
    );
  }
  if (badge.tone === 'amber') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold">
        <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{badge.label}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-medium">
      {badge.label}
    </span>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? selectedProjects
      : selectedProjects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-20 bg-[#fafafa] border-b border-zinc-200 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header + Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Selected Projects
            </p>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950"
            >
              Other Builds &amp; Prototypes
            </h2>
            <p className="text-base text-zinc-600">
              A focused set of products and prototypes covering AI automation, full-stack commerce, RAG retrieval, and Android development.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap gap-1.5 p-1 bg-white rounded-xl border border-zinc-200 shadow-subtle"
          >
            {filterOptions.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-zinc-900 text-white'
                      : 'text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className="bg-white rounded-2xl border border-zinc-200 shadow-card flex flex-col justify-between p-6 sm:p-7 scroll-mt-24 hover:border-zinc-300 transition-colors"
            >
              <div className="space-y-5">
                {/* Top row: Category & Status */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                    {project.categoryLabel}
                  </span>
                  <StatusBadge badge={project.statusBadge} />
                </div>

                {/* Title */}
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 tracking-tight">
                    {project.name}
                  </h3>
                  <p className="text-sm font-medium text-zinc-600">{project.subtitle}</p>
                </div>

                {/* Summary */}
                <p className="text-sm text-zinc-700 leading-relaxed">{project.summary}</p>

                {/* Key Features */}
                <ul className="space-y-2 text-xs sm:text-[13px] text-zinc-600">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-zinc-400 shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Compact Pipeline Flow (when helpful) */}
                {project.pipeline && (
                  <div className="p-3.5 rounded-xl bg-zinc-50 border border-zinc-200/80">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2">
                      Pipeline
                    </div>
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-zinc-700">
                      {project.pipeline.map((step, idx) => (
                        <React.Fragment key={step}>
                          <span className="px-2 py-0.5 rounded bg-white border border-zinc-200">
                            {step}
                          </span>
                          {idx < project.pipeline.length - 1 && (
                            <span className="text-zinc-400" aria-hidden="true">→</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {project.note && (
                  <p className="text-xs text-zinc-500 italic leading-relaxed">{project.note}</p>
                )}
              </div>

              {/* Footer: Tech stack & Links */}
              <div className="mt-6 pt-5 border-t border-zinc-100 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-zinc-100 text-zinc-800 font-mono text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 text-white hover:bg-zinc-800 text-xs font-semibold transition-colors"
                    >
                      <span>Visit Live Website</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
