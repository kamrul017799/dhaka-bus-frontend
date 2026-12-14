/*
 * src/context/AuthContext.jsx - who is logged in, shared with the whole app.
 *
 * PURPOSE
 *   Keeps the current user (or null) in one place and gives every component
 *   login(), register() and logout(). After a page refresh it asks the API
 *   "who am I?" with the saved token, so the user stays logged in.
 *
 * HOW IT CONNECTS
 *   Backend: POST /api/auth/login, POST /api/auth/register, GET /api/auth/me
 *   (app/auth/routes.py). The token itself is stored by api/client.js.
 *   Frontend: main.jsx wraps the app in <AuthProvider>; Navbar, ProtectedRoute
 *   and the login/register pages read it with useAuth().
 */
import { createContext, useContext, useEffect, useState } from "react";
import api, { clearToken, getToken, setToken } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // loading = "a saved token is being checked"; with no saved token there is nothing to check
  const [loading, setLoading] = useState(() => Boolean(getToken()));

  /** On first load: if a token is saved, ask the API who it belongs to. */
  useEffect(() => {
    if (!getToken()) return;
    api
      .get("/auth/me")
      .then((res) => setUser(res.data))
      .catch(() => clearToken())
      .finally(() => setLoading(false));
  }, []);

  /** client.js fires "auth:logout" when the token expires (401). */
  useEffect(() => {
    const onLogout = () => setUser(null);
    window.addEventListener("auth:logout", onLogout);
    return () => window.removeEventListener("auth:logout", onLogout);
  }, []);

  /** Log in, save the JWT, remember the user. Throws the axios error on failure. */
  async function login(email, password) {
    const res = await api.post("/auth/login", { email, password });
    setToken(res.data.access_token);
    setUser(res.data.user);
    return res.data.user;
  }

  /** Create a passenger account, then log straight in. */
  async function register(name, email, password) {
    await api.post("/auth/register", { name, email, password });
    return login(email, password);
  }

  function logout() {
    clearToken();
    setUser(null);
  }

  const value = { user, loading, isAdmin: user?.role === "admin", login, register, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/** Use in any component: const { user, login, logout } = useAuth(); */
export function useAuth() {
  return useContext(AuthContext);
}