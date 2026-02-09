import { NavLink } from "react-router-dom";

const Navbar = () => {
  const activeStyle = { fontWeight: "bold", color: "rgba(228, 153, 48, 1)" };

  return (
    <nav style={{ marginBottom: "20px" }}>
      <NavLink to="/" style={({ isActive }) => isActive ? activeStyle : undefined}>Home</NavLink>{" | "}
      <NavLink to="/products" style={({ isActive }) => isActive ? activeStyle : undefined}>Products</NavLink>
    </nav>
  );
};

export default Navbar;
