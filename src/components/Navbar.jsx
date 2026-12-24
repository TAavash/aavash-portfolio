import { Download } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },{ label: 'Freelance', href: '#/freelance' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/70 bg-[#0B0F19]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="text-sm font-bold tracking-widest text-white">
          AAVASH <span className="text-cyan-400">TAMANG</span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="transition hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="/Aavash_Tamang_CV.pdf"
            download
            className="hidden items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-indigo-500/60 hover:text-white sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download CV
          </a>
          <a
            href="#/freelance"
            className="rounded-lg bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 px-3.5 py-2 text-xs font-semibold text-cyan-300 ring-1 ring-cyan-500/30 transition hover:ring-cyan-400"
          >
            Available for Work
          </a>
        </div>
      </div>
    </header>
  );
}