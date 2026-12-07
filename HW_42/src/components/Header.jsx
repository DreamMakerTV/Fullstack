import { Link, NavLink } from "react-router";

const Header = () => {
  return (
    <header>
      <p>
        <Link to="/">Logo</Link>
      </p>
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/users">Users</NavLink>
        <NavLink to="/contacts">Contacts</NavLink>
      </nav>
    </header>
  );
};

export default Header;
