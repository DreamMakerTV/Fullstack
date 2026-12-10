import { createContext } from "react";
import ComponentA from "./components/ComponentA";

export const ThemeContext = createContext(null);

function App() {
  return (
    <div>
      <ThemeContext.Provider value={"dark"}>
        <ComponentA />
      </ThemeContext.Provider>
    </div>
  );
}

export default App;
