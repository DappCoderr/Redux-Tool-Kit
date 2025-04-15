import { useState } from "react";
import TodoItems from "./TodoItems";
import { useSelector } from "react-redux";

function TodoList() {
  const todo = useSelector((state) => state.todo.todo);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-3">Todo List:</h2>
      <div className="space-y-2">
        {todo.map((todoItem) => (
          <TodoItems
            key={todoItem.id}
            id={todoItem.id}
            text={todoItem.text}
            isCompleted={todoItem.completed}
          />
        ))}
      </div>
    </div>
  );
}

export default TodoList;
