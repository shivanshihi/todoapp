import React from 'react';
import { Link, Outlet } from 'react-router-dom';

export default function App(){
  return (
    <div style={{ maxWidth:700, margin:'30px auto', fontFamily:'sans-serif' }}>
      <header style={{ display:'flex', justifyContent:'space-between', marginBottom:20 }}>
        <h2>Todo App</h2>
        <nav>
          <Link to="/todos" style={{ marginRight:10 }}>Todos</Link>
          <Link to="/login">Login</Link>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
