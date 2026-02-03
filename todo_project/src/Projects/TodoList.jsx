import React, { useState } from "react";
import { TodoProvider } from "../contexts/Todo";
import TodoListItem from "./TodoListItem";

const TodoList = () => {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState();

  const addTodo = () => {
    if (!todo) return;
    const newTodo = {
      id: Date.now(),
      todo: todo,
      completed: false,
    };
    setTodos((prev) => [...prev, newTodo]);
    setTodo("");
  };

  const updateTodo = (id, newText) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, todo: newText } : item))
    );
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  const removeTodo = (id) => {
    setTodos((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TodoProvider
      value={{ todos, addTodo, updateTodo, removeTodo, toggleTodo }}
    >
      <div className="w-full h-screen flex justify-center p-5 bg-white text-slate-700  dark:bg-slate-700 dark:text-white">
        <div className="w-1/2 p-5 rounded-md shadow-lg">
        <div className="w-full flex overflow-hidden rounded-md">
          <input
            type="text"
            placeholder="please type here"
            value={todo}
            onChange={(e) => setTodo(e.target.value)}
            className="focus:outline-none  py-2 px-2 w-full text-md dark:text-slate-700"
          />
          <button onClick={addTodo} className="px-3 py-1 bg-red-500">
            Add
          </button>
          </div>
          <TodoListItem todos={todos} />
        </div>
      </div>
    </TodoProvider>
  );
};

export default TodoList;
