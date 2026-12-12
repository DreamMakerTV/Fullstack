import { useDispatch, useSelector } from "react-redux";
import { increment, decrement } from "../app/slices/counterSlice";

const Counter = () => {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.counter.value);

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  return (
    <div>
      <h1>Counter: {value}</h1>
      <button onClick={handleIncrement}>Increment</button>
      <button onClick={handleDecrement}>Decrement</button>
    </div>
  );
};

export default Counter;
