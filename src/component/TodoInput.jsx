import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../todoSlice";

function TodoInput() {
  const [todo, setTodo] = useState("");

  const dispatch = useDispatch();

  function addText() {
    dispatch(addTodo(todo));
  }

  return (
    <div className="flex gap-2">
      <input
        type="text"
        onChange={(e) => setTodo(e.target.value)}
        value={todo}
        placeholder="Enter a task"
        className="flex-1 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      <button
        onClick={addText}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </div>
  );
}

export default TodoInput;
