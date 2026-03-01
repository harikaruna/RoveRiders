import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router";
import { AuthContextProvider } from "../context/Authcontext.jsx";
import {Toaster} from "react-hot-toast"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthContextProvider>
      <BrowserRouter>
        <App />
        <Toaster/>
      </BrowserRouter>
    </AuthContextProvider>
  </StrictMode>,
);
