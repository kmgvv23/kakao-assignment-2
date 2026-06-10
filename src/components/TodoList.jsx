import TodoItem from "./TodoItem";

function TodoList({ todos, onToggleTodo, onDeleteTodo, onUpdateTodo }) {
  if (todos.length === 0) {
    return (
      <p className="mt-6 text-center text-sm text-gray-400">할 일이 없어요</p>
    );
  }

  return (
    <ul className="flex list-none flex-col gap-2.5">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggleTodo={onToggleTodo}
          onDeleteTodo={onDeleteTodo}
          onUpdateTodo={onUpdateTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
