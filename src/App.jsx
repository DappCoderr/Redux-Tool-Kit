import TodoInput from "./component/TodoInput";
import TodoList from "./component/TodoList";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold text-red-800 mb-6">Todo App</h1>
      <div className="w-full max-w-md bg-white shadow-lg rounded-lg p-6 space-y-6">
        <TodoInput />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
