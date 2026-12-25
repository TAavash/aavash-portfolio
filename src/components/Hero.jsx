import { MapPin } from "lucide-react";
import { HERO_METRICS } from "../constants";

export default function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-6 pb-20 pt-16 md:pt-24">
      <div className="pointer-events-none absolute -top-16 left-1/4 h-72 w-72 rounded-full bg-indigo-600/20 blur-[110px]" />
      <div className="pointer-events-none absolute right-10 top-10 h-64 w-64 rounded-full bg-cyan-500/15 blur-[100px]" />

      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/70 px-3.5 py-1.5 text-xs text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            Imadol, Lalitpur, Nepal · Full-Time &amp; Freelance
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
            <span className="text-gradient">AAVASH TAMANG</span>
          </h1>
          <p className="mt-3 text-base font-medium text-slate-200 sm:text-lg">
            Full-Stack Developer · UI/UX Designer · Graphic Designer
          </p>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            Crafting scalable web applications, intuitive mobile interfaces, and
            cohesive visual brands from concept to deployment.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-indigo-500 to-fuchsia-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-95"
            >
              View Case Studies →
            </a>

            <a
              href="#/freelance"
              className="inline-flex items-center rounded-xl border border-slate-700/90 bg-slate-900/80 px-5 py-2.5 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
            >
              Hire / Freelance
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-sm rounded-2xl border border-indigo-500/30 bg-slate-900/60 p-2 shadow-2xl shadow-indigo-950/50">
            <img
              src="/aavash.png"
              alt="Aavash Tamang"
              className="aspect-[4/3] w-full rounded-xl object-cover object-center"
            />
            <span className="absolute left-4 top-4 rounded-md border border-slate-700 bg-[#0B0F19]/85 px-2.5 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur">
              Full-Stack Dev
            </span>
            <span className="absolute bottom-4 right-4 rounded-md border border-slate-700 bg-[#0B0F19]/85 px-2.5 py-1 text-[11px] font-medium text-indigo-300 backdrop-blur">
              UI/UX Designer
            </span>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {HERO_METRICS.map((m) => (
          <div key={m.label} className="card-glass rounded-2xl p-6">
            <div className="text-3xl font-extrabold text-gradient">
              {m.value}
            </div>
            <div className="mt-1 text-sm font-semibold text-white">
              {m.label}
            </div>
            <div className="text-xs text-slate-400">{m.sub}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
