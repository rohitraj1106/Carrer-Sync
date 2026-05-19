import { BrainCircuit, Gauge, LogOut, MessageSquareText } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import { clearToken } from "../../services/api.js";
import { Button } from "../common/Button.jsx";

/**
 * Authenticated application shell.
 * @returns {JSX.Element} Layout shell.
 */
export function Shell() {
  const navigate = useNavigate();

  /**
   * Clears auth state and navigates to login.
   * @returns {void}
   */
  const handleLogout = () => {
    clearToken();
    navigate("/login");
  };

  const navItems = [
    { to: "/", label: "Dashboard", icon: Gauge },
    { to: "/analysis", label: "Analysis", icon: BrainCircuit },
    { to: "/advisor", label: "Advisor", icon: MessageSquareText }
  ];

  return (
    <div className="min-h-screen bg-[#f7f8f3]">
      <header className="border-b border-ink/10 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div>
            <p className="text-xl font-bold text-ink">CareerSync</p>
            <p className="text-xs font-medium text-ink/60">Resume and skill gap alignment</p>
          </div>
          <nav className="flex flex-wrap items-center gap-2" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `focus-ring inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold ${isActive ? "bg-teal text-white" : "text-ink hover:bg-ink/5"}`}
              >
                <item.icon aria-hidden="true" size={17} />
                {item.label}
              </NavLink>
            ))}
            <Button variant="ghost" icon={LogOut} onClick={handleLogout} aria-label="Log out" />
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
