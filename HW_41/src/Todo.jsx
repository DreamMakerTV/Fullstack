import { useState } from "react";

const Todo = () => {
  const [title, setTitle] = useState("");
  const [todos, setTodos] = useState([]);

  const handleInputChange = (event) => {
    setTitle(event.target.value);
  };

  const handleButtonClick = () => {
    if (!title.trim()) return;

    const newTodo = {
      id: Math.random(),
      name: title,
      finished: false,
    };

    setTodos([...todos, newTodo]);
    setTitle("");
  };

  const handleDeleteTodo = (id) => {
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  };

  return (
    <section>
      <h2>1. Todo List (useState)</h2>
      <div>
        <input
          type="text"
          placeholder="Enter todo name"
          value={title}
          onChange={handleInputChange}
        />
        <button onClick={handleButtonClick}>Submit</button>
      </div>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.name}{" "}
            <button onClick={() => handleDeleteTodo(todo.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Todo;
