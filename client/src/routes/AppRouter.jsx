import { Navigate, Route, Routes } from "react-router-dom";

import { Shell } from "../components/layout/Shell.jsx";
import { getToken } from "../services/api.js";
import { Login } from "../pages/Auth/Login.jsx";
import { Advisor } from "../pages/Advisor/Advisor.jsx";
import { Analysis } from "../pages/Analysis/Analysis.jsx";
import { Dashboard } from "../pages/Dashboard/Dashboard.jsx";

/**
 * Guards authenticated app routes.
 * @returns {JSX.Element} Protected layout or redirect.
 */
function ProtectedShell() {
  return getToken() ? <Shell /> : <Navigate to="/login" replace />;
}

/**
 * Defines CareerSync client routes.
 * @returns {JSX.Element} Route tree.
 */
export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedShell />}>
        <Route index element={<Dashboard />} />
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/advisor" element={<Advisor />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
