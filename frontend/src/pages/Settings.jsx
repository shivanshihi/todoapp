import React, { useEffect, useState } from "react";

export default function Settings() {
  const [username, setUsername] = useState(() => {
    try { return localStorage.getItem("profile_name") || ""; } catch { return ""; }
  });
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem("theme") || "dark"; } catch { return "dark"; }
  });

  useEffect(() => {
    try { localStorage.setItem("profile_name", username); } catch {}
  }, [username]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.classList.add("theme-light");
    else root.classList.remove("theme-light");
    try { localStorage.setItem("theme", theme); } catch {}
  }, [theme]);

  return (
    <div className="container" style={{ paddingTop: 28 }}>
      <h2 style={{ marginBottom: 8 }}>Settings</h2>
      <div className="card" style={{ maxWidth: 680 }}>
        <div style={{ marginBottom: 14 }}>
          <label className="small">Display name</label>
          <input className="input" value={username} onChange={e => setUsername(e.target.value)} placeholder="Your name" />
        </div>

        <div style={{ marginTop: 12 }}>
          <label className="small">Theme</label>
          <div style={{ display: "flex", gap: 10 }}>
            <button className={`button ${theme === "dark" ? "button-primary" : "button-ghost"}`} onClick={() => setTheme("dark")}>Dark</button>
            <button className={`button ${theme === "light" ? "button-primary" : "button-ghost"}`} onClick={() => setTheme("light")}>Light</button>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <button className="button button-primary" onClick={() => alert("Saved — profile name: " + (username || "<none>"))}>Save</button>
        </div>
      </div>
    </div>
  );
}
