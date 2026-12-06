"use client"
import { useEffect, useState } from "react"; 
import * as client from "./client"

type Todo = {_id: string; title: string; completed: boolean};
export default function Todo() {
  const [todos, setTodos] = useState<Todo[]>([]); 
  const [title, setTitle] = useState("");
  const fetchTodos = async () => {
    const todos = await client.findAllTodos();
    setTodos(todos); 
  }
  useEffect(() => {
    fetchTodos(); 
  }, []);
  const showCompleted = async () => {
    const todos = await client.findCompletedTodos(true); 
    setTodos(todos); 
  };
  const onCreateTodo = async (newTodo: string) => {
    if (!newTodo.trim()) return;
    const todo = await client.createTodo({
      title: newTodo, 
      completed: false,
    }); 
    setTodos([...todos, todo]);
    setTitle("");
  };
  const onDeleteTodo = async (todoId: string) => {
    await client.deleteTodo(todoId); 
    setTodos(todos.filter((t) => t._id !== todoId));
  };
  const onToggleCompleted = async (todo: Todo) => {
    const updatedTodo = {...todo, completed: !todo.completed}; 
    await client.updateTodo(updatedTodo);
    setTodos(todos.map((t) => (t._id === todo._id ? updatedTodo : t)));
  };
  return (
    <div> 
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <div> 
        <button 
          onClick={fetchTodos}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
        >
          Find All
        </button>
        <button 
          onClick={showCompleted}
          className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
        >
          Find Completed
        </button>
        <button 
          onClick={() => onCreateTodo(title)}
          className="rounded bg-green-600 px-3 py-1.5 text-sm text-white me-2"

        >
          Create
        </button>
      </div>
      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New todo"
        className="mt-2"
      />
      <div>
        {todos.map((t) => 
        <div 
          className="flex border rounded-xs border-gray-400 w-[400px] py-2 px-2 mt-2"
          key={t._id}
        >
          <input 
            id={`todo-${t._id}`}
            type="checkbox"
            checked={t.completed}
            onChange={() => onToggleCompleted(t)}
          />
          <label
            htmlFor={`todo-${t._id}`}
            className={`ms-2 ${t.completed ? "line-through" : ""}`}
          >
            {t.title}
          </label>
          <button 
            onClick={() => onDeleteTodo(t._id)}
            className="ml-auto rounded bg-red-600 px-3 py-1.5 text-sm text-white me-2"
          >
            delete
          </button>
        </div>
        )}
      </div>
    </div>
  )
}
// type Todo = {_id: string; title: string; completed: boolean};

// export default function Todos() {
//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [title, setTitle] = useState("");
//   const findAll = async () => {
//     setTodos(await client.findAll()); 
//   };
//   const findCompleted = async () => {
//     setTodos(await client.findCompleted(true));
//   };
//   const createTodo = async () => {
//     const newTodo = await client.createTodo({title, completed: false});
//     setTodos([...todos, newTodo]);
//     setTitle("");
//   };
//   return (
//     <div>
//       <h3>Lab 6 todos (Mongoose CRUD)</h3>
//       <button
//         onClick={findAll}
//         className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
//       >
//         Find all
//       </button>
//       <button
//         onClick={findCompleted}
//         className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
//       >
//         Find completed
//       </button>
//       <button
//         onClick={createTodo}
//         className="rounded bg-green-600 px-3 py-1.5 text-sm text-white me-2"
//       >
//         Create
//       </button>
//       <input 
//         value={title}
//         onChange={(e) => setTitle(e.target.value)}
//       />
      
//     </div>
//   )
// }