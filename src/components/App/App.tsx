import { useState } from "react";
import type { Todo } from "../../types/todo";
import css from "./App.module.css";
import TodoForm from "../Form/Form";
import TodoList from "../TodoList/TodoList";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  console.log(todos);

  const addTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    setTodos((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        text: trimmed,
        done: false,
      },
    ]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((el) => (el.id === id ? { ...el, done: !el.done } : el))
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((el) => el.id !== id));
  };

  return (
    <div className={css.app}>
      <h1 className={css.title}>Todo List</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList items={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
    </div>
  );
}
