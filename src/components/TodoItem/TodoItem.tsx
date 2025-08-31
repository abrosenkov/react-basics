import clsx from "clsx";
import css from "./TodoItem.module.css";
import type { Todo } from "../../types/todo";

interface TodoItemProps {
  item: Todo;
  onToggle: () => void;
  onDelete: () => void;
}

export default function TodoItem({ item, onToggle, onDelete }: TodoItemProps) {
  return (
    <li className={clsx(css.item, item.done ? css.done : "")}>
      <label className={css.check}>
        <input type="checkbox" checked={item.done} onChange={onToggle} />
        <span>{item.text}</span>
      </label>
      <button className={clsx(css.btn, css.danger)} onClick={onDelete}>
        Delete
      </button>
    </li>
  );
}
