/*
 * src/main.jsx - the starting point of the React app.
 *
 * PURPOSE
 *   Puts the app into <div id="root"> in index.html and wraps it in:
 *   BrowserRouter (page URLs) and AuthProvider (who is logged in).
 *
 * HOW IT CONNECTS
 *   index.html loads this file; it renders App.jsx and loads index.css.
 */
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);