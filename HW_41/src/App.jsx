import { useState } from "react";
import Todo from "./Todo";
import Box from "./Box";
import Users from "./Users";

function App() {
  const [isVisible, setIsVisible] = useState(false);

  const handleToggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <h1>HW_41 — React: useState & useEffect</h1>

      <Todo />

      <hr />

      <section>
        <h2>2. Lifecycle & useEffect</h2>
        <button onClick={handleToggleVisibility}>Toggle visibility</button>
        {isVisible && <Box />}
      </section>

      <hr />

      <Users />
    </div>
  );
}

export default App;
