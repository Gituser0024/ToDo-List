import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import TodoItem from "./components/TodoItem";

const STORAGE_KEY = "todo-list-items";
const FILTERS = ["All", "Active", "Done"];

function loadTodos() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function App() {
  const [todos, setTodos] = useState(loadTodos);
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch {
      /* storage unavailable, app still works for this session */
    }
  }, [todos]);

  const addTodo = (e) => {
    e.preventDefault();
    const value = text.trim();
    if (!value) return;
    setTodos((prev) => [{ id: Date.now(), text: value, done: false }, ...prev]);
    setText("");
  };

  const toggleTodo = (id) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  const deleteTodo = (id) => setTodos((prev) => prev.filter((t) => t.id !== id));
  const editTodo = (id, newText) =>
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  const clearDone = () => setTodos((prev) => prev.filter((t) => !t.done));

  const remaining = todos.filter((t) => !t.done).length;
  const doneCount = todos.length - remaining;
  const visible = todos.filter((t) =>
    filter === "Active" ? !t.done : filter === "Done" ? t.done : true
  );

  const emptyMessage =
    todos.length === 0
      ? "No tasks yet. Add your first one above."
      : filter === "Active"
      ? "Nothing left to do."
      : "No finished tasks yet.";

  return (
    <div className="min-h-screen bg-slate-900 px-4 py-10 sm:py-16">
      <main className="mx-auto w-full max-w-xl">
        <header className="mb-6 flex items-end justify-between">
          <h1 className="text-4xl font-bold tracking-tight text-slate-100">
            To-Do List
          </h1>
          <p className="pb-1 text-sm text-slate-400" aria-live="polite">
            {todos.length === 0
              ? "Empty"
              : `${remaining} of ${todos.length} left`}
          </p>
        </header>

        <section className="rounded-2xl bg-slate-200 p-5 shadow-xl sm:p-6">
          <form onSubmit={addTodo} className="mb-4 flex gap-2">
            <label htmlFor="new-task" className="sr-only">
              New task
            </label>
            <input
              id="new-task"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="What needs doing?"
              className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-white px-3 py-2.5 text-slate-900 placeholder-slate-500 outline-none focus:border-slate-900"
            />
            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-slate-100 transition-colors hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Add task
            </button>
          </form>

          <div className="mb-2 flex gap-1" role="group" aria-label="Filter tasks">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 ${
                  filter === f
                    ? "bg-slate-900 text-slate-100"
                    : "text-slate-700 hover:bg-slate-300"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <p className="py-8 text-center text-slate-600">{emptyMessage}</p>
          ) : (
            <ul>
              <AnimatePresence initial={false}>
                {visible.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={toggleTodo}
                    onDelete={deleteTodo}
                    onEdit={editTodo}
                  />
                ))}
              </AnimatePresence>
            </ul>
          )}

          {doneCount > 0 && (
            <div className="mt-3 flex justify-end border-t border-slate-300 pt-3">
              <button
                type="button"
                onClick={clearDone}
                className="rounded px-2 py-1 text-sm font-medium text-slate-700 hover:bg-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
              >
                Clear {doneCount} finished
              </button>
            </div>
          )}
        </section>

        <p className="mt-4 text-center text-xs text-slate-500">
          Double-click a task to edit it. Tasks are saved in this browser.
        </p>
      </main>
    </div>
  );
}

export default App;
