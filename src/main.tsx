import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { RTLProvider } from "@/providers";
import "@/shared/i18n/config";
import App from "./App";

import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RTLProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </RTLProvider>
  </StrictMode>
);
