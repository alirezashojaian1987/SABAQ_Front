import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./routes/routes";
import { AuthProvider } from "./Context/AuthContext";

import "./index.scss";
import "./App.css";
import ToastContainer from "./components/toast/toast-container";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <ToastContainer/>
      <RouterProvider router={router}/>
    </AuthProvider>
  </StrictMode>
);