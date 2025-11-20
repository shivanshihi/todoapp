import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo";
import { FiMoon, FiSun, FiSettings } from "react-icons/fi";

export default function Header() {
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("theme-light");
    } else {
      root.classList.remove("theme-light");
    }
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  const toggle = () => setTheme(t => (t === "dark" ? "light" : "dark"));

  return (
    <header className="app-header">
      <div className="container header-inner">
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div className="logo" aria-hidden>
                <Logo size={36} />
              </div>
            </div>
            <div>
              <h1 className="brand-title">Todo App</h1>
              <div className="brand-sub">small & focused</div>
            </div>
          </div>
        </div>

        <nav style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div className="header-nav">
            <NavLink to="/" end style={({isActive}) => ({ marginLeft:6, color: isActive ? "var(--accent)" : "inherit" })}>Home</NavLink>
            <NavLink to="/todos" style={({isActive}) => ({ marginLeft:6, color: isActive ? "var(--accent)" : "inherit" })}>Todos</NavLink>
            <NavLink to="/login" style={({isActive}) => ({ marginLeft:6, color: isActive ? "var(--accent)" : "inherit" })}>Login</NavLink>
            <NavLink to="/signup" style={({isActive}) => ({ marginLeft:6, color: isActive ? "var(--accent)" : "inherit" })}>Signup</NavLink>
            <NavLink to="/settings" style={({isActive}) => ({ marginLeft:6, color: isActive ? "var(--accent)" : "inherit" })}>
              <FiSettings style={{ verticalAlign: "middle" }} />
            </NavLink>
          </div>

          <button
            aria-label="Toggle theme"
            className="theme-toggle"
            onClick={toggle}
            title="Toggle theme"
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}{" "}
            <span style={{ marginLeft: 8, fontWeight: 700 }}>{theme === "dark" ? "Light" : "Dark"}</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
