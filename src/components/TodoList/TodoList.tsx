import type { Todo } from "../../types/todo";
import TodoItem from "../TodoItem/TodoItem";
import css from "./TodoList.module.css";

interface TodoListProps {
  items: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TodoList({ items, onToggle, onDelete }: TodoListProps) {
  console.log(items, onDelete, onToggle);
  return (
    <ul className={css.list}>
      {items.map((item) => (
        <TodoItem
          key={item.id}
          item={item}
          onToggle={() => onToggle(item.id)}
          onDelete={() => onDelete(item.id)}
        />
      ))}
    </ul>
  );
}
