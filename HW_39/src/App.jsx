import { Box } from "./Box";
import { Users } from "./Users";

function App() {
  return (
    <div>
      <Box isLoading={true} />
      <Box isDiscount={true} />
      <Box />
      <Users />
    </div>
  );
}

export default App;
