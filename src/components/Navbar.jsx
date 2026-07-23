/* ========================================
   COMPONENTE NAVBAR (Barra de Navegación)
   ======================================== */
/* Navbar.jsx
   Descripción: Barra de navegación superior fija con enlaces a cada sección.
   Utiliza Bootstrap para el diseño responsivo con menú colapsable en móviles. */

import React from 'react';

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        {/* Marca / Logo del portafolio */}
        <a className="navbar-brand" href="#inicio">Mi Portafolio</a>
        {/* Botón de menú hamburguesa para dispositivos móviles */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Abrir menú de navegación"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        {/* Enlaces de navegación a cada sección del portafolio */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#resumen">Resumen</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#proyectos">Proyectos</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#educacion">Educación</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">Contacto</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
