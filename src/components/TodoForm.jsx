import { useState } from "react";

function TodoForm({ onAddTodo }) {
  const [text, setText] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!text.trim()) {
      setMessage("할 일을 입력한 다음 추가해 주세요.");
      return;
    }

    onAddTodo(text);
    setText("");
    setMessage("");
  };

  return (
    <form className="mb-3 space-y-1.5" onSubmit={handleSubmit}>
      <div className="flex gap-2">
        <input
          className="min-h-11 min-w-0 flex-1 rounded-lg border-2 border-[#e0d6f7] px-3.5 text-[0.95rem] outline-none transition focus:border-[#672be0]"
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="새로운 할 일을 입력하세요"
        />
        <button
          className="min-h-11 rounded-lg bg-[#672be0] px-4 text-sm font-semibold text-white transition hover:bg-[#531ec0]"
          type="submit"
        >
          추가
        </button>
      </div>
      {message && <p className="pl-1 text-sm text-red-600">{message}</p>}
    </form>
  );
}

export default TodoForm;
