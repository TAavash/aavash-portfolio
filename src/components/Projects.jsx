import { useState } from 'react';
import { Code2, ExternalLink, Layers } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../constants';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
            02 // Featured Work
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Projects &amp; Case Studies
          </h2>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Project Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="card-glass group flex flex-col overflow-hidden rounded-2xl transition hover:border-indigo-500/50"
          >
            <div className="relative h-44 overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900">
              {project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-slate-500">
                  <Layers className="h-7 w-7 text-indigo-400/70" />
                  <span className="text-[11px] font-medium tracking-wide uppercase">
                    Preview Coming Soon
                  </span>
                </div>
              )}

              <span className="absolute left-3 top-3 rounded-md bg-[#0B0F19]/85 px-2.5 py-1 text-[11px] font-medium text-cyan-300 ring-1 ring-slate-700/80 backdrop-blur">
                {project.category}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-base font-bold text-white">
                  {project.title}
                </h3>
                <div className="flex items-center gap-2 text-slate-400">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="transition hover:text-white"
                    >
                      <Code2 className="h-4 w-4" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} live preview`}
                      className="transition hover:text-cyan-400"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {project.role && (
                <p className="mt-0.5 text-[11px] font-medium text-indigo-300">
                  {project.role}
                </p>
              )}

              <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-400">
                {project.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-indigo-500/10 px-2 py-1 text-[11px] font-medium text-indigo-300 ring-1 ring-indigo-500/20"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}