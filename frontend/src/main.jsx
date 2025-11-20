import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css"; // keep or remove if you suspect CSS causing blank screen

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Could not find #root element in index.html");
}
createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
