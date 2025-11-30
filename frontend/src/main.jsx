// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css"; // 1) import tailwind css

// 2) createRoot attaches React to DOM
const container = document.getElementById("root");
const root = createRoot(container);

// 3) Wrap App with BrowserRouter for routing
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

