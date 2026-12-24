import { CONTACT_INFO } from '../constants';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/70 py-8 text-center text-xs text-slate-500">
      <div className="mb-3 flex justify-center gap-5 text-slate-400">
        <a
          href={CONTACT_INFO.github}
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-white"
        >
          GitHub
        </a>
        <a
          href={CONTACT_INFO.linkedin}
          target="_blank"
          rel="noreferrer"
          className="transition hover:text-white"
        >
          LinkedIn
        </a>
      </div>
      <p>© {new Date().getFullYear()} Aavash Tamang. All rights reserved.</p>
    </footer>
  );
}