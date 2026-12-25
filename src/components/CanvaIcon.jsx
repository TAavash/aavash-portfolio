export function CanvaIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="#07B9CE"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.4 14.5a4.2 4.2 0 0 1-3.1 1.3c-2.2 0-3.8-1.6-3.8-3.8S10.1 8.2 12.3 8.2c1.2 0 2.3.5 3.1 1.3"
      />
    </svg>
  );
}