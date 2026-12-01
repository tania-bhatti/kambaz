"use client"
import { useState } from "react"
import * as client from "./client"

type Todo = {_id: string; title: string; completed: boolean};

export default function Todos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");
  const findAll = async () => {
    setTodos(await client.findAll()); 
  };
  const findCompleted = async () => {
    setTodos(await client.findCompleted(true));
  };
  const createTodo = async () => {
    const newTodo = await client.createTodo({title, completed: false});
    setTodos([...todos, newTodo]);
    setTitle("");
  };
  return (
    <div>
      <h3>Lab 6 todos (Mongoose CRUD)</h3>
      <button
        onClick={findAll}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
      >
        Find all
      </button>
      <button
        onClick={findCompleted}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white me-2"
      >
        Find completed
      </button>
      <button
        onClick={createTodo}
        className="rounded bg-green-600 px-3 py-1.5 text-sm text-white me-2"
      >
        Create
      </button>
      <input 
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
    </div>
  )
}