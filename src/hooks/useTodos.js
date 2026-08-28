import { useCallback, useEffect, useState } from "react";
import todoService from "../services/todoService.js";

/**
 * Owns all todo state + CRUD operations. Components stay presentational;
 * this hook is the single source of truth for talking to the API.
 */
export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mutatingId, setMutatingId] = useState(null); // id currently being updated/deleted

  const fetchTodos = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await todoService.getTodos();
      setTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const addTodo = useCallback(async (title) => {
    setError(null);
    try {
      const created = await todoService.createTodo({ title, completed: false });
      // Prepend so the newest todo is immediately visible
      setTodos((prev) => [created, ...prev]);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }, []);

  const toggleTodo = useCallback(async (id, completed) => {
    setMutatingId(id);
    setError(null);
    try {
      await todoService.updateTodo(id, { completed });
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setMutatingId(null);
    }
  }, []);

  const editTodo = useCallback(async (id, title) => {
    setMutatingId(id);
    setError(null);
    try {
      await todoService.updateTodo(id, { title });
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title } : t)));
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setMutatingId(null);
    }
  }, []);

  const removeTodo = useCallback(async (id) => {
    setMutatingId(id);
    setError(null);
    try {
      await todoService.deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setMutatingId(null);
    }
  }, []);

  return {
    todos,
    isLoading,
    error,
    mutatingId,
    refresh: fetchTodos,
    addTodo,
    toggleTodo,
    editTodo,
    removeTodo,
    dismissError: () => setError(null),
  };
}
