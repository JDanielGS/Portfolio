/* ========================================
   ARCHIVO PRINCIPAL DE ENTRADA (Entry Point)
   ======================================== */
/* main.jsx
   Descripción: Punto de entrada de la aplicación React.
   Importa Bootstrap, los estilos globales y renderiza el componente App. */

import React from 'react';
import ReactDOM from 'react-dom/client';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import App from './App';
import './App.css';

/* Selecciona el elemento root del DOM y renderiza la aplicación */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
