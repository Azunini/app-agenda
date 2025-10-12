// Importa React (necesario para trabajar con JSX)
import React from "react";

// Importa createRoot desde react-dom/client, que es la nueva forma (desde React 18) de renderizar la app
import { createRoot } from "react-dom/client";

// Importa tu componente principal App (es el "corazón" de tu aplicación)
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter as Router } from "react-router-dom";
// Obtiene el nodo root del DOM (el div con id="root" que está en tu index.html)
const root = createRoot(document.getElementById("root"));

// Renderiza la aplicación dentro de ese root
root.render(
  /* StrictMode es un "modo estricto" que ayuda a detectar errores potenciales
    en desarrollo */
  <Router>
    <AuthProvider>
      <App></App>
    </AuthProvider>
  </Router>
);

/*
En tu index.js o App.jsx, envolvé todo dentro del AuthProvider 
para que los componentes puedan acceder al contexto:
*/
