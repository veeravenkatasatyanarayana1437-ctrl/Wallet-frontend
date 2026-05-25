import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { Toaster } from "react-hot-toast";
import App from "./App.tsx";
import theme from "./theme/index.ts";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#fff", color: "#0F1131", border: "1px solid rgba(108,99,255,0.25)", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" },
        }}
      />
    </ThemeProvider>
  </React.StrictMode>
);
