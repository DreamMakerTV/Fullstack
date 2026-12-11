import useFetch from "../hooks/useFetch";

const Todos = () => {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/todos",
  );

  return (
    <div>
      <h1>List of Todos</h1>
      {loading && <h2>Loading...</h2>}
      {error && <h2 style={{ color: "red" }}>{error}</h2>}
      <ul>
        {data.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
