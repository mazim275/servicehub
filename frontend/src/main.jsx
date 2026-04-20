import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ProviderAuthProvider } from "./context/ProviderAuthContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ProviderAuthProvider>
        <App />
      </ProviderAuthProvider>
    </AuthProvider>
  </StrictMode>
);
