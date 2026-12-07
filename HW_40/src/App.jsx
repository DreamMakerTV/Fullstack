import { Button } from "./components/Button";
import { Input } from "./components/Input";
import { Counter } from "./components/Counter";

function App() {
  const handleSubmit = (event) => {
    console.log("Submit", event);
  };

  const handleCancel = () => {
    console.warn("Cancel");
  };

  const handleReset = () => {
    console.log("Reset");
  };

  return (
    <div>
      <Counter />
      <hr />
      <Input />
      <div>
        <Button text="Submit" onClick={handleSubmit} />
        <Button text="Cancel" onClick={handleCancel} />
        <Button text="Reset" onClick={handleReset} />
      </div>
    </div>
  );
}

export default App;
