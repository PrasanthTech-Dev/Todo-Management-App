import { useState } from "react";

export default function TodoForm({ onAdd, isSubmitting }) {
  const [title, setTitle] = useState("");
  const [touched, setTouched] = useState(false);

  const trimmed = title.trim();
  const validationError =
    touched && trimmed.length === 0
      ? "Title can't be empty."
      : touched && trimmed.length < 3
      ? "Title needs at least 3 characters."
      : null;

  async function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (trimmed.length < 3) return;

    const ok = await onAdd(trimmed);
    if (ok) {
      setTitle("");
      setTouched(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Add a new todo — e.g. Ship the CRUD integration"
          aria-label="New todo title"
          aria-invalid={Boolean(validationError)}
          className={`w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-ink shadow-card outline-none transition placeholder:text-ink/40 focus:ring-2 ${
            validationError
              ? "border-danger-500 focus:border-danger-500 focus:ring-danger-50"
              : "border-line focus:border-accent-400 focus:ring-accent-100"
          }`}
        />
        {validationError && (
          <p className="mt-1 text-xs font-medium text-danger-500">{validationError}</p>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-accent-500 px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" d="M12 5v14M5 12h14" />
        </svg>
        {isSubmitting ? "Adding…" : "Add"}
      </button>
    </form>
  );
}
