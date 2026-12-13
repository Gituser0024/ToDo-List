import { useState } from "react";
import { motion } from "framer-motion";
import { FiCheck, FiTrash2 } from "react-icons/fi";

function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);

  const save = () => {
    const text = draft.trim();
    if (text && text !== todo.text) onEdit(todo.id, text);
    else setDraft(todo.text);
    setEditing(false);
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.18 }}
      className="group flex items-center gap-3 border-b border-slate-300 py-3 last:border-b-0"
    >
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        aria-label={todo.done ? "Mark as not done" : "Mark as done"}
        aria-pressed={todo.done}
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-slate-900 ${
          todo.done
            ? "border-amber-500 bg-amber-500 text-slate-900"
            : "border-slate-400 bg-transparent text-transparent hover:border-slate-700"
        }`}
      >
        <FiCheck size={14} strokeWidth={3} />
      </button>

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") {
              setDraft(todo.text);
              setEditing(false);
            }
          }}
          className="min-w-0 flex-1 rounded border border-slate-400 bg-white px-2 py-1 text-slate-900 outline-none focus:border-slate-900"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          title="Double-click to edit"
          className={`min-w-0 flex-1 cursor-text break-words ${
            todo.done ? "text-slate-500 line-through" : "text-slate-900"
          }`}
        >
          {todo.text}
        </span>
      )}

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        aria-label={`Delete ${todo.text}`}
        className="rounded p-1.5 text-slate-500 transition-colors hover:bg-red-100 hover:text-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
      >
        <FiTrash2 size={18} />
      </button>
    </motion.li>
  );
}

export default TodoItem;
