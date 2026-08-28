export default function LoadingSpinner({ label = "Loading todos…" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-surface/50 py-16">
      <svg
        className="h-6 w-6 animate-spin text-accent-500"
        viewBox="0 0 24 24"
        fill="none"
      >
        <circle className="opacity-20" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path
          className="opacity-90"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        />
      </svg>
      <p className="font-mono text-xs uppercase tracking-widest text-ink/40">{label}</p>
    </div>
  );
}
