import { NavLink, Route, Routes } from "react-router";
import Users from "./pages/Users";
import Posts from "./pages/Posts";
import Todos from "./pages/Todos";

function App() {
  return (
    <>
      <nav>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/posts">Posts</NavLink>
        <NavLink to="/todos">Todos</NavLink>
      </nav>

      <main>
        <Routes>
          <Route path="/users" element={<Users />} />
          <Route path="/posts" element={<Posts />} />
          <Route path="/todos" element={<Todos />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
