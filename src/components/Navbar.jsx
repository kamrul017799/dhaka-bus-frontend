/*
 * src/components/Navbar.jsx - the menu bar at the top of every page.
 *
 * PURPOSE
 *   Shows links that fit the visitor: Login/Register for guests,
 *   the user's name + Logout for logged-in users, an Admin link for admins.
 *
 * HOW IT CONNECTS
 *   Reads useAuth() from AuthContext.jsx; links point to routes in App.jsx.
 */
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand">🚌 Dhaka Bus Route Finder</Link>
      <nav>
        <NavLink to="/" end>Search</NavLink>
        {isAdmin && <NavLink to="/admin">Admin</NavLink>}
        {user ? (
          <>
            <span className="muted">Hi, {user.name}</span>
            <button className="link-button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      </nav>
    </header>
  );
}