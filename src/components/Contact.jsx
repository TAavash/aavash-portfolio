import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

const SCOPES = ['Web App', 'Mobile App', 'UI/UX', 'Graphic Design'];

export default function Contact() {
  const [selectedScope, setSelectedScope] = useState('Web App');
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `${selectedScope} Project Inquiry`
  )}`;

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
        04 // Get in Touch
      </p>
      <h2 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
        Let&apos;s Build Something Exceptional
      </h2>

      <div className="mt-8 rounded-3xl bg-gradient-to-r from-cyan-500/25 via-indigo-500/25 to-purple-500/25 p-[1px]">
        <div className="rounded-3xl bg-[#0F172A]/95 p-8 text-center sm:p-12">
          <p className="text-sm font-medium text-slate-300">
            Have an exciting project or job opportunity? Select a scope below:
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {SCOPES.map((scope) => (
              <button
                key={scope}
                type="button"
                onClick={() => setSelectedScope(scope)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  selectedScope === scope
                    ? 'bg-indigo-600 text-white'
                    : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                {scope}
              </button>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-300">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 transition hover:text-cyan-400"
            >
              <Mail className="h-4 w-4 text-cyan-400" />
              {CONTACT_INFO.email}
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <Copy className="h-3.5 w-3.5 opacity-70" />
              )}
            </button>

            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4 text-indigo-400" />
              {CONTACT_INFO.phone}
            </span>

            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-purple-400" />
              {CONTACT_INFO.location}
            </span>
          </div>

          <a
            href={mailtoHref}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:opacity-95"
          >
            Send an Email
            <Send className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}