import { Link, useLocation } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import "./component.css";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  if (!user || location.pathname === "/" || location.pathname === "/register") return null;
  
  if (location.pathname === "/dashboard" || location.pathname === "/clients") {
    return (
      <nav className="navbar">
        <div className="navbar-links">
          <Link 
            to="/dashboard" 
            className={`navbar-link ${location.pathname === "/dashboard" ? "active" : ""}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/clients" 
            className={`navbar-link ${location.pathname === "/clients" ? "active" : ""}`}
          >
            Clients
          </Link>
        </div>
        <button
          onClick={logout}
          className="navbar-logout"
        >
          Logout
        </button>
      </nav>
    );
  }
  
  return null;
}