import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { App } from "./App";
import { Home } from "./components/pages/Home";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={""} />
        <Route path="/projects" element={""} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
