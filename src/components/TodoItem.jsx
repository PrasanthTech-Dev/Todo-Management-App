import { useState } from "react";

export default function TodoItem({ todo, isMutating, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.title);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  async function saveEdit() {
    const trimmed = draft.trim();
    if (!trimmed || trimmed === todo.title) {
      setDraft(todo.title);
      setIsEditing(false);
      return;
    }
    const ok = await onEdit(todo.id, trimmed);
    if (ok) setIsEditing(false);
  }

  return (
    <li className="group flex items-start gap-3 rounded-xl border border-line bg-surface p-4 shadow-card transition hover:border-accent-100">
      {/* Status rail */}
      <span
        className={`mt-1 h-2 w-2 shrink-0 rounded-full ${
          todo.completed ? "bg-done-dot" : "bg-pending-dot"
        }`}
        aria-hidden="true"
      />

      {/* Checkbox */}
      <button
        type="button"
        onClick={() => onToggle(todo.id, !todo.completed)}
        disabled={isMutating}
        aria-pressed={todo.completed}
        aria-label={todo.completed ? "Mark as pending" : "Mark as completed"}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition disabled:opacity-50 ${
          todo.completed
            ? "border-done-dot bg-done-dot text-white"
            : "border-line hover:border-accent-400"
        }`}
      >
        {todo.completed && (
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      {/* Title / edit field */}
      <div className="min-w-0 flex-1">
        {isEditing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEdit();
              if (e.key === "Escape") {
                setDraft(todo.title);
                setIsEditing(false);
              }
            }}
            className="w-full rounded-md border border-accent-400 px-2 py-1 text-sm outline-none ring-2 ring-accent-100"
          />
        ) : (
          <p
            className="todo-title truncate text-sm font-medium text-ink"
            data-done={todo.completed}
            title={todo.title}
          >
            {todo.title}
          </p>
        )}

        <div className="mt-1 flex items-center gap-2 font-mono text-[11px] text-ink/40">
          <span>#{String(todo.id).padStart(3, "0")}</span>
          <span
            className={`rounded px-1.5 py-0.5 font-sans font-semibold ${
              todo.completed ? "bg-done-bg text-done-text" : "bg-pending-bg text-pending-text"
            }`}
          >
            {todo.completed ? "Completed" : "Pending"}
          </span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          disabled={isMutating}
          aria-label="Edit todo"
          className="rounded-md p-1.5 text-ink/40 hover:bg-canvas hover:text-accent-600 disabled:opacity-50"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
          </svg>
        </button>

        {confirmingDelete ? (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => onDelete(todo.id)}
              disabled={isMutating}
              className="rounded-md bg-danger-500 px-2 py-1 text-xs font-semibold text-white hover:bg-danger-600 disabled:opacity-50"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmingDelete(false)}
              className="rounded-md px-2 py-1 text-xs font-semibold text-ink/50 hover:bg-canvas"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmingDelete(true)}
            disabled={isMutating}
            aria-label="Delete todo"
            className="rounded-md p-1.5 text-ink/40 hover:bg-danger-50 hover:text-danger-500 disabled:opacity-50"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M9 7V5a2 2 0 012-2h2a2 2 0 012 2v2m-9 0 1 12a2 2 0 002 2h4a2 2 0 002-2l1-12" />
            </svg>
          </button>
        )}
      </div>
    </li>
  );
}
