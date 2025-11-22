import { useState } from "react";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [currentTab, setCurrentTab] = useState("todo");
  const [searchQuery, setSearchQuery] = useState("");

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, { id: Date.now(), text: newTodo.trim(), completed: false }]);
      setNewTodo("");
    }
  };

  const updateTodo = (id, newText) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: newText } : todo));
    setEditingId(null);
    setEditingText("");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, completed: !todo.completed } : todo));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditingText(text);
  };

  const filteredTodos = todos.filter(todo => {
    const matchesTab = currentTab === "todo" ? !todo.completed : todo.completed;
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-center mb-6">To-Do App</h1>

        {/* Add Todo */}
        <div className="flex mb-4">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
            placeholder="Add a new todo..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={addTodo}
            className="px-4 py-2 bg-blue-500 text-white rounded-r-md hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        {/* Search */}
        <div className="mb-4">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search todos..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tabs */}
        <div className="flex mb-4">
          <button
            onClick={() => setCurrentTab("todo")}
            className={`flex-1 py-2 px-4 rounded-l-md ${currentTab === "todo" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            To Do ({todos.filter(t => !t.completed).length})
          </button>
          <button
            onClick={() => setCurrentTab("completed")}
            className={`flex-1 py-2 px-4 rounded-r-md ${currentTab === "completed" ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Completed ({todos.filter(t => t.completed).length})
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-2">
          {filteredTodos.map(todo => (
            <li key={todo.id} className="flex items-center p-3 bg-gray-50 rounded-md">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(todo.id)}
                className="mr-3"
              />
              {editingId === todo.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && updateTodo(todo.id, editingText)}
                  onBlur={() => updateTodo(todo.id, editingText)}
                  className="flex-1 px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  autoFocus
                />
              ) : (
                <span
                  className={`flex-1 ${todo.completed ? "line-through text-gray-500" : ""}`}
                  onClick={() => startEditing(todo.id, todo.text)}
                >
                  {todo.text}
                </span>
              )}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="ml-2 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
        {filteredTodos.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No todos found.</p>
        )}
      </div>
    </div>
  );
}
