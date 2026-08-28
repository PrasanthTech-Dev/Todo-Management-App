export default function Header({ total, doneCount, onRefresh, isLoading }) {
  const pendingCount = total - doneCount;

  return (
    <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
          Todo Management App
        </h1>
        <p className="mt-1 font-mono text-sm text-ink/50">
          {pendingCount} open · {doneCount} done · {total} total
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isLoading}
        className="inline-flex items-center gap-2 self-start rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-card transition hover:border-accent-400 hover:text-accent-600 disabled:cursor-not-allowed disabled:opacity-50 sm:self-auto"
      >
        <svg
          className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 4v5h5M20 20v-5h-5M4.5 9a8 8 0 0114.9-2.5M19.5 15a8 8 0 01-14.9 2.5"
          />
        </svg>
        Refresh
      </button>
    </header>
  );
}
