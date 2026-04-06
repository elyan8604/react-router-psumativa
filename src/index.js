import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Importar Bootstrap para estilos y responsive
import 'bootstrap/dist/css/bootstrap.min.css';

// Importar CSS propio opcional
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);