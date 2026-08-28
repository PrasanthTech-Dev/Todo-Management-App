# Tasklog — Todo Management App

A React + Tailwind CSS todo manager integrated with the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) REST API.

## Features

- Fetch todos with `GET /todos` (Axios)
- Create with `POST /todos`
- Update / toggle status with `PATCH /todos/:id`
- Delete with `DELETE /todos/:id`
- Live search by title
- Filter: All / Pending / Completed
- Loading, error, and empty states
- Refresh button
- Inline validation on the create form
- Fully responsive layout

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (defaults to `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  services/
    todoService.js     # All API calls live here (Axios instance + CRUD methods)
  hooks/
    useTodos.js         # State management + wraps service calls with loading/error handling
  components/
    Header.jsx           # Title, live stats, refresh button
    SearchBar.jsx         # Search input
    FilterTabs.jsx        # All / Pending / Completed filter
    TodoForm.jsx          # Create-todo form with validation
    TodoList.jsx          # Renders TodoItem list
    TodoItem.jsx           # Single todo row: toggle, inline edit, delete
    LoadingSpinner.jsx    # Loading indicator
    EmptyState.jsx         # Empty state (no todos / no results)
    ErrorBanner.jsx        # Dismissible error banner with retry
  App.jsx                # Composes everything, owns search/filter UI state
  main.jsx                # React entry point
  index.css                # Tailwind directives + small custom styles
```

## Notes on the API

JSONPlaceholder is a fake/mock API: `POST`, `PATCH`, and `DELETE` requests
succeed and return realistic responses, but nothing is actually persisted on
the server (a refresh of the *original* 200 todos will not include your
changes). This app calls the real endpoints for every action (so the network
tab shows genuine requests/responses) and then reflects successful responses
in local React state, which is the standard pattern for working with this
API in a learning project.

## Learning objectives covered

- CRUD API integration (GET, POST, PATCH, DELETE)
- Axios + async/await
- React state management (`useState`, custom hook, `useMemo`)
- Form handling and validation
- Loading / error / empty UI states
- A dedicated API service layer, decoupled from components
- Reusable, single-responsibility components
