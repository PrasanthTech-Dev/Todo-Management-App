export default function EmptyState({ hasFilters, onClearFilters }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-line bg-surface/50 py-16 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-50 text-accent-500">
        <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l3 3L22 4M3 12a9 9 0 1018 0 9 9 0 00-18 0z" opacity="0.4" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h8" />
        </svg>
      </div>
      <div>
        <p className="text-sm font-semibold text-ink">
          {hasFilters ? "No todos match your search or filter." : "No todos yet."}
        </p>
        <p className="mt-1 text-sm text-ink/50">
          {hasFilters
            ? "Try a different keyword or switch back to All."
            : "Add your first todo above to get started."}
        </p>
      </div>
      {hasFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="mt-1 rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-ink hover:border-accent-400 hover:text-accent-600"
        >
          Clear search & filter
        </button>
      )}
    </div>
  );
}
