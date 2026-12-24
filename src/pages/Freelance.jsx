import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Layers, Sparkles } from 'lucide-react';
import { CONTACT_INFO, FREELANCE_CATEGORIES } from '../constants';

const TRACK_TABS = ['All', 'Software Development', 'UI/UX', 'Canva & Graphics'];

export default function Freelance({ onBackHome }) {
  const [activeTrack, setActiveTrack] = useState('All');
  const [selectedScope, setSelectedScope] = useState('Projects');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const visibleTracks = useMemo(() => {
    if (activeTrack === 'All') return FREELANCE_CATEGORIES;
    return FREELANCE_CATEGORIES.filter((t) => t.track === activeTrack);
  }, [activeTrack]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const inquiryHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Freelance Inquiry — ${selectedScope}`
  )}`;

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-10">
      {/* Top bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <a
          href="#/"
          onClick={(e) => {
            if (onBackHome) {
              e.preventDefault();
              onBackHome();
            }
          }}
          className="inline-flex items-center gap-2 text-sm text-slate-300 transition hover:text-cyan-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Portfolio
        </a>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          Available for Contract Scopes
        </span>
      </div>

      {/* Header */}
      <header className="mt-8 rounded-3xl border border-slate-800/90 bg-[#0F172A]/80 p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Capabilities &amp; Contract Categories
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Pick the Exact Capability Your Project Needs
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
          Instead of browsing a long project archive, use this breakdown to hire for specific
          engineering layers, UX stages, or Canva-ready visual assets.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={inquiryHref}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:opacity-95"
          >
            Inquire About {selectedScope}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-slate-500"
          >
            {copiedEmail ? (
              <>
                <Check className="h-4 w-4 text-emerald-400" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-cyan-400" />
                {CONTACT_INFO.email}
              </>
            )}
          </button>
        </div>
      </header>

      {/* Filter pills */}
      <div className="mt-10 flex flex-wrap gap-2">
        {TRACK_TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTrack(tab)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
              activeTrack === tab
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Category columns */}
      <section className="mt-6 grid gap-6 lg:grid-cols-3">
        {visibleTracks.map((group) => (
          <div
            key={group.id}
            className="card-glass flex flex-col rounded-2xl border border-slate-800/80 p-6"
          >
            <div className="border-b border-slate-800/80 pb-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-widest text-cyan-400">
                  {group.badge}
                </span>
                <Layers className="h-4 w-4 text-slate-400" />
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-white">{group.track}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {group.description}
              </p>
            </div>

            <div className="mt-4 space-y-3">
              {group.categories.map((cat) => {
                const isSelected = selectedScope === cat.name;
                return (
                  <button
                    key={cat.name}
                    type="button"
                    onClick={() => setSelectedScope(cat.name)}
                    className={`w-full rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-cyan-400/70 bg-cyan-500/10'
                        : 'border-slate-800 bg-slate-900/70 hover:border-slate-600'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{cat.name}</span>
                      {isSelected && <Sparkles className="h-3.5 w-3.5 text-cyan-400" />}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {cat.detail}
                    </p>
                    <p className="mt-2 text-[11px] text-slate-400">{cat.examples}</p>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}