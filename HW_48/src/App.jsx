import { NavLink, Route, Routes } from "react-router-dom";
import Main from "./pages/Main";
import Cart from "./pages/Cart";
import Counter from "./pages/Counter";

function App() {
  return (
    <div>
      <nav style={{ display: "flex", gap: "15px", marginBottom: "20px" }}>
        <NavLink to="/">Main</NavLink>
        <NavLink to="/cart">Cart</NavLink>
        <NavLink to="/counter">Counter</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/counter" element={<Counter />} />
      </Routes>
    </div>
  );
}

export default App;
