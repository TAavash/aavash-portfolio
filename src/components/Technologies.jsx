import { TECH_GROUPS } from '../constants';

export default function Technologies() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        01 // About &amp; Stack
      </p>
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        Bridging Code and Aesthetic Design
      </h2>
      <p className="mt-2 max-w-2xl text-sm text-slate-400">
        I build robust, scalable systems and craft intuitive, visually appealing
        interfaces across web, mobile, and brand identity.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {TECH_GROUPS.map((group) => (
          <div key={group.title} className="card-glass rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-slate-200">
              {group.title}
            </h3>

            <div className="mt-5 flex flex-wrap gap-4">
              {group.items.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="group flex w-16 flex-col items-center gap-2 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/90 transition group-hover:-translate-y-0.5 group-hover:border-indigo-400/60">
                    {Icon && <Icon className="h-6 w-6" style={{ color }} />}
                  </div>
                  <span className="text-[11px] leading-tight font-medium text-slate-300">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}