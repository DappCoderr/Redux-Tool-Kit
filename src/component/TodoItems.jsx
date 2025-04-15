import { useDispatch } from "react-redux";
import { removeTodo } from "../todoSlice";

function TodoItems({ id, text, isCompleted }) {
  const dispatch = useDispatch();

  function handleRemove() {
    dispatch(removeTodo(id));
  }
  return (
    <div className="flex items-center justify-between bg-gray-100 p-3 rounded shadow-sm">
      <div className="flex items-center gap-2">
        <input type="checkbox" checked={isCompleted} readOnly />
        <span className={`text-gray-700 ${isCompleted ? "line-through" : ""}`}>
          {text}
        </span>
      </div>
      <button
        onClick={handleRemove}
        className="text-red-500 hover:text-red-700 font-bold"
      >
        ✕
      </button>
    </div>
  );
}

export default TodoItems;
