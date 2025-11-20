// frontend/src/components/TodoItem.jsx
import React, { useState, useRef, useEffect } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onUpdate }) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(todo.text);
  const inputRef = useRef();

  useEffect(() => {
    if (editing) inputRef.current?.focus();
  }, [editing]);

  function handleDoubleClick() {
    setEditing(true);
  }

  async function save() {
    const trimmed = value.trim();
    if (!trimmed) return setEditing(false);
    if (trimmed === todo.text) {
      setEditing(false);
      return;
    }
    await onUpdate(todo._id, { text: trimmed });
    setEditing(false);
  }

  function onKeyDown(e) {
    if (e.key === 'Enter') save();
    if (e.key === 'Escape') {
      setValue(todo.text);
      setEditing(false);
    }
  }

  return (
    <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', width:'100%'}}>
      <div style={{display:'flex', gap:12, alignItems:'center', minWidth:0}}>
        <input
          id={`todo-${todo._id}`}
          type="checkbox"
          checked={!!todo.done}
          onChange={() => onToggle(todo._id, todo.done)}
        />

        {!editing ? (
          <label htmlFor={`todo-${todo._id}`} onDoubleClick={handleDoubleClick} className={`todo-text ${todo.done ? 'done' : ''}`}>
            {todo.text}
          </label>
        ) : (
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={save}
            onKeyDown={onKeyDown}
            className="input"
            aria-label="Edit todo"
          />
        )}
      </div>

      <div style={{display:'flex', gap:8}}>
        <button className="icon-btn" onClick={() => onDelete(todo._id)} title="Delete">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M3 6h18" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M8 6v12a2 2 0 002 2h4a2 2 0 002-2V6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
            <path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
