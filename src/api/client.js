/*
 * src/api/client.js - the ONE place that talks to the Flask API.
 *
 * PURPOSE
 *   An axios instance with the API address from .env (VITE_API_URL), plus:
 *   - adds "Authorization: Bearer <token>" to every request when logged in
 *   - logs the user out automatically when the API answers 401 (token expired)
 *   - errorMessage() turns any API error into one readable sentence
 *
 * HOW IT CONNECTS
 *   Backend: every URL here is relative to http://127.0.0.1:5000/api, and the
 *   error format { error, message, detail } comes from app/errors.py.
 *   Frontend: AuthContext.jsx and every page import `api` from this file,
 *   so no page ever types the server address or the token itself.
 */
import axios from "axios";

const TOKEN_KEY = "dhaka_bus_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

/** Before each request: attach the saved JWT (if there is one). */
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

/** After each response: a 401 with a saved token means it expired -> log out everywhere. */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && getToken()) {
      clearToken();
      window.dispatchEvent(new Event("auth:logout"));
    }
    return Promise.reject(error);
  }
);

/**
 * One readable message for any failed request.
 * 422 validation errors look like { detail: { json: { email: ["Not a valid email address."] } } }
 * and are turned into "email: Not a valid email address."
 */
export function errorMessage(error) {
  if (!error.response) return "Cannot reach the server. Is the backend (flask run) running?";
  const data = error.response.data || {};
  const fields = data.detail?.json || data.detail?.query;
  if (fields) {
    return Object.entries(fields)
      .map(([field, problems]) => `${field}: ${[].concat(problems).join(" ")}`)
      .join(" · ");
  }
  return data.message || "Something went wrong. Please try again.";
}

export default api;