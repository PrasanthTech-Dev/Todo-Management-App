import axios from "axios";

// Centralized Axios instance — base URL + shared config lives in one place
// so every request in the app goes through the same client.
const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// JSONPlaceholder has 200 todos; we cap the initial fetch so the list
// stays fast and demoable. Bump or remove `_limit` if you want the full set.
const DEFAULT_LIMIT = 200;

/**
 * Normalizes a raw API todo into the shape the app uses everywhere.
 * Keeps the rest of the app decoupled from the API's exact field names.
 */
function normalizeTodo(raw) {
  return {
    id: raw.id,
    title: raw.title ?? "",
    completed: Boolean(raw.completed),
    userId: raw.userId ?? 1,
  };
}

/**
 * Wraps any Axios error into a consistent, human-readable message so
 * components never have to inspect Axios internals directly.
 */
function toFriendlyError(error, fallback) {
  if (error.response) {
    // Server responded with a non-2xx status
    return new Error(
      `${fallback} (server responded with ${error.response.status})`
    );
  }
  if (error.request) {
    // Request was made but no response received
    return new Error(`${fallback} — no response from server. Check your connection.`);
  }
  return new Error(`${fallback} — ${error.message}`);
}

export const todoService = {
  /** GET /todos — fetch the todo list */
  async getTodos(limit = DEFAULT_LIMIT) {
    try {
      const { data } = await api.get("/todos", {
        params: limit ? { _limit: limit } : undefined,
      });
      return data.map(normalizeTodo);
    } catch (error) {
      throw toFriendlyError(error, "Failed to load todos");
    }
  },

  /** POST /todos — create a new todo */
  async createTodo({ title, completed = false, userId = 1 }) {
    try {
      const { data } = await api.post("/todos", { title, completed, userId });
      // JSONPlaceholder always echoes id: 201 for new items since it doesn't
      // really persist data. We generate a locally-unique id so multiple
      // creates in one session don't collide in the UI.
      return normalizeTodo({ ...data, id: data.id ?? Date.now() });
    } catch (error) {
      throw toFriendlyError(error, "Failed to create todo");
    }
  },

  /** PATCH /todos/:id — partially update a todo (e.g. toggle completed) */
  async updateTodo(id, updates) {
    try {
      const { data } = await api.patch(`/todos/${id}`, updates);
      return normalizeTodo({ id, ...updates, ...data });
    } catch (error) {
      throw toFriendlyError(error, "Failed to update todo");
    }
  },

  /** DELETE /todos/:id — remove a todo */
  async deleteTodo(id) {
    try {
      await api.delete(`/todos/${id}`);
      return id;
    } catch (error) {
      throw toFriendlyError(error, "Failed to delete todo");
    }
  },
};

export default todoService;
