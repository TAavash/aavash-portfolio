import { Briefcase, GraduationCap } from 'lucide-react';
import { EDUCATION, EXPERIENCES } from '../constants';

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        03 // Experience
      </p>
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        Career Journey &amp; Education
      </h2>

      <div className="relative mt-8 space-y-6 border-l border-slate-800 pl-6">
        {EXPERIENCES.map((exp) => (
          <div key={exp.company} className="relative">
            <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500/20 ring-4 ring-[#0B0F19]">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
            </span>

            <div className="card-glass rounded-2xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-medium text-cyan-300">
                  <Briefcase className="h-3.5 w-3.5" />
                  {exp.period} · {exp.company}
                </div>
                <span className="text-xs text-slate-400">{exp.location}</span>
              </div>

              <h3 className="mt-2 text-lg font-bold text-white">{exp.role}</h3>

              <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
                {exp.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-cyan-400">•</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-slate-300 ring-1 ring-slate-700/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}

        {EDUCATION.map((edu) => (
          <div key={edu.degree} className="relative">
            <span className="absolute -left-[31px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-500/20 ring-4 ring-[#0B0F19]">
              <GraduationCap className="h-3 w-3 text-indigo-300" />
            </span>

            <div className="card-glass rounded-2xl p-6">
              <p className="text-xs font-medium text-indigo-300">{edu.period}</p>
              <h3 className="mt-1 text-base font-bold text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                {edu.institution} · {edu.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}