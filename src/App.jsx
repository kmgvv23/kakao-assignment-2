import { useEffect, useMemo, useState } from "react";
import DateNavigator from "./components/DateNavigator";
import FilterTabs from "./components/FilterTabs";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import WeekView from "./components/WeekView";
import { startOfWeek, toDateKey } from "./utils/date";

const STORAGE_KEYS = {
  todos: "todos",
  selectedDate: "selectedDate",
  weekBaseDate: "weekBaseDate",
};

const readStorage = (key, fallbackValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallbackValue;
  } catch {
    return fallbackValue;
  }
};

function App() {
  const todayKey = toDateKey(new Date());

  const [todos, setTodos] = useState(() => {
    const savedTodos = readStorage(STORAGE_KEYS.todos, []);
    return savedTodos.map((todo) => ({
      ...todo,
      completed: Boolean(todo.completed ?? todo.done),
    }));
  });
  const [selectedDate, setSelectedDate] = useState(() =>
    readStorage(STORAGE_KEYS.selectedDate, todayKey),
  );
  const [weekBaseDate, setWeekBaseDate] = useState(() =>
    readStorage(STORAGE_KEYS.weekBaseDate, toDateKey(startOfWeek(new Date()))),
  );
  const [currentFilter, setCurrentFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.todos, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.selectedDate, JSON.stringify(selectedDate));
  }, [selectedDate]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.weekBaseDate, JSON.stringify(weekBaseDate));
  }, [weekBaseDate]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      date: selectedDate,
    };

    setTodos((prevTodos) => [...prevTodos, newTodo]);
  };

  const toggleTodo = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const updateTodo = (id, text) => {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, text: text.trim() } : todo)),
    );
  };

  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => todo.date === selectedDate)
      .filter((todo) => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
      });
  }, [todos, selectedDate, currentFilter]);

  const selectedTotal = todos.filter((todo) => todo.date === selectedDate).length;
  const completedTotal = todos.filter((todo) => todo.date === selectedDate && todo.completed).length;

  return (
    <main className="flex min-h-screen justify-center px-4 py-10">
      <section className="h-fit w-full max-w-[480px] rounded-2xl bg-white px-7 py-8 shadow-[0_4px_24px_rgba(103,43,224,0.1)]">
        <header className="mb-6">
          <h1 className="text-3xl font-bold text-[#672be0]">Todo</h1>
        </header>

        <WeekView
          weekBaseDate={weekBaseDate}
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          setWeekBaseDate={setWeekBaseDate}
          todos={todos}
        />

        <DateNavigator selectedDate={selectedDate} setSelectedDate={setSelectedDate} />

        <TodoForm onAddTodo={addTodo} />
        <FilterTabs currentFilter={currentFilter} setCurrentFilter={setCurrentFilter} />

        <div className="mb-3 flex justify-end gap-3 text-xs text-gray-400">
          <span>전체 {selectedTotal}개</span>
          <span>완료 {completedTotal}개</span>
        </div>

        <TodoList
          todos={filteredTodos}
          onToggleTodo={toggleTodo}
          onDeleteTodo={deleteTodo}
          onUpdateTodo={updateTodo}
        />
      </section>
    </main>
  );
}

export default App;
