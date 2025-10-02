import { useEffect, useState } from "react";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [time, setTime] = useState(new Date());

  // 🔹 Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // 🔹 Salvar no localStorage sempre que mudar
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // 🔹 Atualizar hora em tempo real
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const addTodo = () => {
    if (!text.trim()) return;
    setTodos([
      ...todos,
      { id: Date.now(), text: text.trim(), done: false },
    ]);
    setText("");
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, done: !t.done } : t
      )
    );
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.done));
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-4 transition-colors ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div
        className={`shadow-lg rounded-xl w-full max-w-md p-6 ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <h1 className="text-2xl font-bold mb-4 text-center">
          ✅ Lista de Tarefas
        </h1>

        {/* Input */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
            placeholder="Digite uma tarefa..."
            className={`flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400 ${
              darkMode
                ? "bg-gray-700 text-white border-gray-600"
                : "bg-white text-black"
            }`}
          />
          <button
            onClick={addTodo}
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600 transition"
          >
            +
          </button>
        </div>

        {/* Lista */}
        <ul className="space-y-2 mb-4">
          {todos.length === 0 && (
            <p className="text-gray-500 text-sm text-center">
              Nenhuma tarefa ainda. Adicione acima 👆
            </p>
          )}
          {todos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center justify-between border rounded-lg p-2 ${
                darkMode ? "bg-gray-700 border-gray-600" : "bg-gray-50"
              }`}
            >
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() => toggleTodo(todo.id)}
                  className="w-4 h-4"
                />
                <span
                  className={`${
                    todo.done
                      ? "line-through text-gray-400"
                      : darkMode
                      ? "text-white"
                      : "text-gray-800"
                  }`}
                >
                  {todo.text}
                </span>
              </div>
              <button
                onClick={() => removeTodo(todo.id)}
                className="text-red-500 hover:text-red-700 transition"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>

        {/* Rodapé */}
        <div className="flex flex-col gap-2 items-center justify-between">
          <span className="text-sm">
            {remaining === 0
              ? "🎉 Tudo concluído!"
              : `${remaining} tarefa${
                  remaining > 1 ? "s" : ""
                } restante${remaining > 1 ? "s" : ""}`}
          </span>

          {todos.some((t) => t.done) && (
            <button
              onClick={clearCompleted}
              className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition"
            >
              Limpar concluídas
            </button>
          )}

          {/* Relógio em tempo real */}
          <span className="text-xs opacity-75">
            {time.toLocaleTimeString()}
          </span>

          {/* Botão dark mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mt-2 px-3 py-1 rounded-lg border text-sm hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            Alternar {darkMode ? "☀️ Claro" : "🌙 Escuro"}
          </button>
        </div>
      </div>
    </div>
  );
}
