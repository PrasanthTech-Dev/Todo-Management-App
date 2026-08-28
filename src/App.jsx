import { useEffect, useMemo, useState } from "react";
import { useTodos } from "./hooks/useTodos.js";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import FilterTabs from "./components/FilterTabs.jsx";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import EmptyState from "./components/EmptyState.jsx";
import ErrorBanner from "./components/ErrorBanner.jsx";
import Pagination from "./components/Pagination.jsx";

export default function App() {
  const {
    todos,
    isLoading,
    error,
    mutatingId,
    refresh,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    dismissError,
  } = useTodos();

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all"); // all | pending | completed
  const [isAdding, setIsAdding] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesSearch = todo.title
        .toLowerCase()
        .includes(search.trim().toLowerCase());
      const matchesFilter =
        filter === "all" ||
        (filter === "completed" && todo.completed) ||
        (filter === "pending" && !todo.completed);
      return matchesSearch && matchesFilter;
    });
  }, [todos, search, filter]);

  const hasActiveFilters = Boolean(search) || filter !== "all";

  const ITEMS_PER_PAGE = 8;
  const totalPages = Math.ceil(filteredTodos.length / ITEMS_PER_PAGE);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, filter]);

  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedTodos = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredTodos.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredTodos, currentPage]);

  async function handleAdd(title) {
    setIsAdding(true);
    const ok = await addTodo(title);
    setIsAdding(false);
    if (ok) {
      setCurrentPage(1);
    }
    return ok;
  }

  function clearFilters() {
    setSearch("");
    setFilter("all");
  }

  const doneCount = todos.filter((t) => t.completed).length;

  return (
    <div className="min-h-screen bg-canvas">
      <div className="mx-auto flex max-w-2xl flex-col gap-5 px-4 py-8 sm:py-12">
        <Header
          total={todos.length}
          doneCount={doneCount}
          onRefresh={refresh}
          isLoading={isLoading}
        />

        <TodoForm onAdd={handleAdd} isSubmitting={isAdding} />

        <ErrorBanner message={error} onDismiss={dismissError} onRetry={refresh} />

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar value={search} onChange={setSearch} />
          <FilterTabs value={filter} onChange={setFilter} />
        </div>

        {isLoading ? (
          <LoadingSpinner />
        ) : filteredTodos.length === 0 ? (
          <EmptyState hasFilters={hasActiveFilters} onClearFilters={clearFilters} />
        ) : (
          <>
            <TodoList
              todos={paginatedTodos}
              mutatingId={mutatingId}
              onToggle={toggleTodo}
              onEdit={editTodo}
              onDelete={removeTodo}
            />
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              totalItems={filteredTodos.length}
              itemsPerPage={ITEMS_PER_PAGE}
            />
          </>
        )}
      </div>
    </div>
  );
}
