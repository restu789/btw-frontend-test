import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ListTodo,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useAuthStore } from "../../store/authStore";
import useCurrentTime from "../../hooks/useCurrentTime";

export default function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const [open, setOpen] = useState(false);

  const logout = useAuthStore((state) => state.logout);
  const currentTime = useCurrentTime();

  function handleLogout() {
    logout();
    setOpen(false);
    navigate("/login");
  }

  function handleNavigate(path: string) {
    navigate(path);
    setOpen(false);
  }

  return (
    <div className="app-shell">
      <button
        className="hamburger"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      {open && (
        <div
          className="sidebar-overlay"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`sidebar ${
          open ? "sidebar-open" : ""
        }`}
      >
        <h2 className="logo">
          BTW TASK
        </h2>

        <div className="current-time">
          {currentTime || "Connecting..."}
        </div>

        <nav className="sidebar-menu">
          <button
            className={
              location.pathname === "/"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigate("/")
            }
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>

          <button
            className={
              location.pathname === "/tasks"
                ? "active"
                : ""
            }
            onClick={() =>
              handleNavigate("/tasks")
            }
          >
            <ListTodo size={18} />
            Tasks
          </button>
        </nav>

        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Logout
        </button>
      </aside>

      <main className="content">
        <Outlet />
      </main>
    </div>
  );
}