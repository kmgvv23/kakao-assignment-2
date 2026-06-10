import { useState } from "react";

function TodoItem({ todo, onToggleTodo, onDeleteTodo, onUpdateTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const saveEdit = () => {
    if (!editText.trim()) return;

    onUpdateTodo(todo.id, editText);
    setIsEditing(false);
  };

  const cancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <li
      className={`rounded-[10px] border-2 p-3 transition hover:shadow-[0_2px_8px_rgba(103,43,224,0.08)] ${
        todo.completed ? "border-gray-200 bg-[#f5f4fa]" : "border-[#e0d6f7] bg-[#fafafa]"
      }`}
    >
      {isEditing ? (
        <div className="flex gap-2">
          <input
            className="min-h-9 min-w-0 flex-1 rounded-md border-2 border-[#672be0] px-2 outline-none"
            value={editText}
            onChange={(event) => setEditText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") saveEdit();
              if (event.key === "Escape") cancelEdit();
            }}
            autoFocus
          />
          <div className="flex shrink-0 gap-1.5">
            <button
              className="rounded-md bg-[#672be0] px-2.5 py-1.5 text-xs font-semibold text-white hover:opacity-75"
              type="button"
              onClick={saveEdit}
            >
              저장
            </button>
            <button
              className="rounded-md bg-[#e0d6f7] px-2.5 py-1.5 text-xs font-semibold text-[#672be0] hover:opacity-75"
              type="button"
              onClick={cancelEdit}
            >
              취소
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-3">
          <input
            className="h-[18px] w-[18px] shrink-0 accent-[#672be0]"
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggleTodo(todo.id)}
            aria-label="완료 처리"
          />
          <span className={`flex-1 break-all text-[0.95rem] ${todo.completed ? "text-gray-400 line-through" : "text-gray-900"}`}>
            {todo.text}
          </span>
          <button
            className="rounded-md bg-[#e0d6f7] px-2.5 py-1.5 text-xs font-semibold text-[#672be0] hover:opacity-75"
            type="button"
            onClick={() => setIsEditing(true)}
          >
            수정
          </button>
          <button
            className="rounded-md bg-[#fde8e8] px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:opacity-75"
            type="button"
            onClick={() => onDeleteTodo(todo.id)}
          >
            삭제
          </button>
        </div>
      )}
    </li>
  );
}

export default TodoItem;
