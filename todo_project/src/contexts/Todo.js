import { createContext, useContext } from "react";

export const TodoContext = createContext({
    todos: [
        {
            id: Date.now(),
            todo: "Sample todo",
            completed: false
        }
    ],
    addTodo: () => {},
    updateTodo: () => {},
    removeTodo: () => {},
    toggleTodo: () => {}, 
});

export const useTodo = () => {
    return useContext(TodoContext);
}

export const TodoProvider = TodoContext.Provider;