import TodoItem from "./TodoItem.jsx";

export default function TodoList({ todos, mutatingId, onToggle, onEdit, onDelete }) {
  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          isMutating={mutatingId === todo.id}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
