const FILTERS = [
  { key: "all", label: "All" },
  { key: "pending", label: "Pending" },
  { key: "completed", label: "Completed" },
];

export default function FilterTabs({ value, onChange }) {
  return (
    <div
      role="tablist"
      aria-label="Filter todos"
      className="inline-flex shrink-0 rounded-lg border border-line bg-surface p-1 shadow-card"
    >
      {FILTERS.map((f) => {
        const active = value === f.key;
        return (
          <button
            key={f.key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.key)}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              active
                ? "bg-accent-500 text-white shadow-sm"
                : "text-ink/60 hover:text-ink"
            }`}
          >
            {f.label}
          </button>
        );
      })}
    </div>
  );
}
