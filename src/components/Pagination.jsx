import React from "react";

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  totalItems,
  itemsPerPage,
}) {
  if (totalItems === 0) return null;

  const startIndex = (currentPage - 1) * itemsPerPage + 1;
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems);

  // Helper to generate the pages array with ellipses
  const getPages = () => {
    const pages = [];
    const range = 1; // Number of pages to show around current page

    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 ||
        i === totalPages ||
        (i >= currentPage - range && i <= currentPage + range)
      ) {
        pages.push(i);
      } else if (pages[pages.length - 1] !== "...") {
        pages.push("...");
      }
    }
    return pages;
  };

  const pages = getPages();

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 py-2 border-t border-line/60">
      {/* Item range summary */}
      <div className="text-sm font-medium text-ink/40 select-none">
        Showing <span className="font-semibold text-ink/80">{startIndex}</span> to{" "}
        <span className="font-semibold text-ink/80">{endIndex}</span> of{" "}
        <span className="font-semibold text-ink/80">{totalItems}</span> total
      </div>

      {totalPages > 1 && (
        <nav
          className="flex items-center gap-1.5"
          aria-label="Pagination Navigation"
        >
          {/* Previous Button */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-sm font-semibold text-ink/50 transition hover:border-accent-400 hover:text-accent-600 disabled:pointer-events-none disabled:opacity-30"
            aria-label="Previous Page"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Page Numbers */}
          {pages.map((page, index) => {
            if (page === "...") {
              return (
                <span
                  key={`ellipsis-${index}`}
                  className="flex h-9 w-6 items-center justify-center text-xs font-semibold text-ink/30 select-none"
                >
                  ...
                </span>
              );
            }

            const isActive = page === currentPage;

            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold transition ${
                  isActive
                    ? "bg-accent-500 text-white border-accent-500 shadow-sm"
                    : "border-line bg-surface text-ink/70 hover:border-accent-400 hover:text-accent-600"
                }`}
              >
                {page}
              </button>
            );
          })}

          {/* Next Button */}
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-sm font-semibold text-ink/50 transition hover:border-accent-400 hover:text-accent-600 disabled:pointer-events-none disabled:opacity-30"
            aria-label="Next Page"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </nav>
      )}
    </div>
  );
}
