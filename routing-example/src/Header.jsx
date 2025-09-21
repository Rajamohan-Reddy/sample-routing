import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

function Header() {
  const navigate = useNavigate();

  const logout = () => {
    Cookies.remove("jwt_token");
    navigate("/login"); // programmatic navigation
  };
  return (
    <header style={{ padding: "20px", background: "#f5f5f5" }}>
      <h1>My React App</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </nav>
      <button onClick={() => logout()}></button>
    </header>
  );
}

export default Header;
