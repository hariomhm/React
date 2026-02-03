import React, { useState } from "react";
import { useTodo } from "../contexts/Todo";

const TodoListItem = ({ todos }) => {
  const { removeTodo, updateTodo, toggleTodo } = useTodo();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleEdit = (item) => {
    setEditId(item.id);
    setEditText(item.todo);
  };

  const handleSave = (id) => {
    updateTodo(id, editText);
    setEditId(null);
    setEditText("");
  };

  return (
    <div>
      {todos.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-3 my-2 p-2 border-b"
        >
          <input
            type="checkbox"
            checked={item.completed}
            onChange={() => toggleTodo(item.id)}
          />
          <div className="w-full flex justify-between">
            <div>
              {editId === item.id ? (
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="border px-2 py-1 focus:outline-none dark:text-slate-700"
                />
              ) : (
                <span className={item.completed ? "line-through" : ""}>
                  {item.todo}
                </span>
              )}
            </div>
            <div className="flex gap-2">
              {editId === item.id ? (
                <button
                  onClick={() => handleSave(item.id)}
                  className="text-green-600"
                >
                  save
                </button>
              ) : (
                <button
                  onClick={() => handleEdit(item)}
                  className={`text-blue-600 ${
                    item.completed ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  disabled={item.completed}
                >
                  edit
                </button>
              )}

              <button
                onClick={() => removeTodo(item.id)}
                className="text-red-600"
              >
                delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TodoListItem;
