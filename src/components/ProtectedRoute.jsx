/*
 * src/components/ProtectedRoute.jsx - a guard around pages that need login.
 *
 * PURPOSE
 *   Not logged in -> sends the user to /login (and back here after login).
 *   adminOnly and not an admin -> sends the user to the home page.
 *
 * HOW IT CONNECTS
 *   Reads useAuth() from AuthContext.jsx. Used in App.jsx around pages like
 *   Favorites (Day 8) and the admin pages. This only hides pages; the real
 *   security is the backend, which still answers 401/403 to wrong users.
 */
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();

  if (loading) return <p className="muted">Loading...</p>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (adminOnly && !isAdmin) return <Navigate to="/" replace />;
  return children;
}