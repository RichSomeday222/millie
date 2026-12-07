import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@fontsource/42dot-sans/latin-300.css";
import "@fontsource/42dot-sans/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400.css";
import "@fontsource/cormorant-garamond/latin-400-italic.css";
import "./styles.css";
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
