"use client";
import React, { useEffect, useState } from "react";
interface Todo {
  id: string;
  task: string;
  completed: boolean;
}
export const Todo = () => {
  const [task, settask] = useState("");
  const [todos, settodos] = useState<Todo[]>([]);

  const fetchTodos = async () => {
    const res = await fetch("/api/todos");
    const data = await res.json();
    settodos(data);
  };

  const addTodo = async () => {
    if (!task.trim()) return;
    const res = await fetch("api/todos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });
    settask("");
    fetchTodos();
  };
  const toggleComplete = async (todo: Todo) => {
    const res = await fetch("api/todos", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...todo, completed: !todo.completed }),
    });
    fetchTodos();
  };
  const DeleteTodo = async (id: string) => {
    await fetch(`api/todos/${id}`, {
      method: "DELETE",
    });
    fetchTodos();
  };
  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 top-[4rem]">
      <h1>To Do Project</h1>
      <div className="gap-4 flex p-2">
        <input
          value={task}
          onChange={(e) => settask(e.target.value)}
          type="text"
          placeholder="Enter your Todo"
          className="pl-1"
        ></input>
        <button
          className="font-bold p-2 bg-green-300 rounded-xl"
          onClick={addTodo}
        >
          Add
        </button>
      </div>

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span
              style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
              }}
              onClick={() => toggleComplete(todo)}
            >
              {todo.task}
            </span>
            <button onClick={() => DeleteTodo(todo.id)}>Delete Me</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
