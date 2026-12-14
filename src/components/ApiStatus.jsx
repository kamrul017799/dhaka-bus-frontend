/*
 * src/components/ApiStatus.jsx - small "is the backend connected?" badge.
 *
 * PURPOSE
 *   Calls GET /api/health once and shows green "API connected" or a red
 *   warning, so a stopped backend is noticed at once instead of strange errors.
 *
 * HOW IT CONNECTS
 *   Uses api from api/client.js -> app/health/routes.py on the backend.
 *   Shown in the footer by App.jsx.
 */
import { useEffect, useState } from "react";
import api from "../api/client";

export default function ApiStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    api.get("/health")
      .then(() => setStatus("ok"))
      .catch(() => setStatus("down"));
  }, []);

  if (status === "checking") return <span className="muted">Checking API...</span>;
  return status === "ok"
    ? <span className="ok">● API connected</span>
    : <span className="error-text">● API not reachable, start the backend with flask run</span>;
}