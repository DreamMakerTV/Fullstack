import { Route, Routes } from "react-router";
import Header from "./components/Header";
import Home from "./pages/Home";
import Users from "./pages/Users";
import UserDetails from "./pages/UserDetails";
import Contacts from "./pages/Contacts";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:userId" element={<UserDetails />} />
        <Route path="/contacts" element={<Contacts />} />

        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer>Footer</footer>
    </div>
  );
}

export default App;
