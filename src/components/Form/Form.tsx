import { useState } from "react";
import css from "./Form.module.css";
import clsx from "clsx";

interface TodoFormProps {
  onAdd: (text: string) => void;
}

export default function TodoForm({ onAdd }: TodoFormProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onAdd(value);
    setValue("");
  };

  return (
    <form className={css.form} onSubmit={handleSubmit}>
      <input
        name="task"
        value={value}
        className={css.input}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a task..."
      />
      <button className={clsx(css.btn, css.primary)} type="submit">
        Add
      </button>
    </form>
  );
}
