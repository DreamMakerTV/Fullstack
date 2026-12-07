import { useEffect, useState } from "react";

const Box = () => {
  const [count, setCount] = useState(0);
  const [count2, setCount2] = useState(0);

  const handleIncrementCount = () => {
    setCount(count + 1);
  };

  const handleIncrementCount2 = () => {
    setCount2(count2 + 1);
  };

  useEffect(() => {
    console.log("API call (mount или изменился count2):", count2);
  }, [count2]);

  return (
    <div>
      <h3>Box Component</h3>
      <p>
        Count 1: {count} | Count 2: {count2}
      </p>
      <button onClick={handleIncrementCount}>Increment count 1</button>{" "}
      <button onClick={handleIncrementCount2}>Increment count 2</button>
    </div>
  );
};

export default Box;
