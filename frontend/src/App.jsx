import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./pages/Home";
import Settings from "./pages/Settings";
import Todos from "./pages/Todos";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function Footer() {
  return (
    <footer className="app-footer">
      <div className="container center">
        Built with <span style={{ margin: "0 6px" }}>❤️</span> — your friendly todo app
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos" element={<Todos />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
