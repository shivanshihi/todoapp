import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main>
      <div className="container hero-wrap">
        <div className="hero animate-fadeUp">
          <div className="hero-left">
            <h2 className="hero-title">A small & focused Todo App</h2>
            <p className="hero-sub">Lightweight todo manager built for quick capture and distraction-free focus. Create tasks, mark them done, edit them inline — designed to stay out of your way.</p>
            <div className="cta-row">
              <Link to="/todos" className="btn btn-primary">Open Todos</Link>
              <Link to="/signup" className="btn btn-ghost">Create account</Link>
            </div>
          </div>

          <aside className="tip-card" aria-hidden>
            <h3>Tip</h3>
            <p style={{ marginTop: 8 }}>Double-click any todo to edit it inline. The design keeps things calm and fast.</p>
            <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
              <Link to="/todos" className="btn btn-ghost">Learn more</Link>
              <Link to="/login" className="btn btn-ghost">Login</Link>
            </div>
          </aside>
        </div>
      </div>

      <section className="container section">
        <h3>Why this app?</h3>
        <p className="muted">The design focuses on clarity and speed. It’s intentionally minimal — no noisy widgets, just a focused place to capture and complete your tasks.</p>
      </section>
    </main>
  );
}
