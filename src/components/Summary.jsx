/* ========================================
   COMPONENTE SUMMARY (Resumen / Inicio)
   ======================================== */
/* Summary.jsx
   Descripción: Sección principal de presentación personal.
   Muestra foto de perfil con efecto zoom, nombre, descripción profesional
   y botones de navegación a proyectos y contacto. */

import React from 'react';

function Summary() {
  return (
    <section id="resumen" className="hero-section">
      <div className="container text-center">
        {/* Título principal y descripción profesional */}
        <h1 className="display-4 fw-bold mb-3">Hola, soy José Daniel Gacha Suta</h1>
        <p className="lead fs-5 mb-4">
          Desarrollador Full Stack apasionado por crear aplicaciones web modernas, 
          responsivas y centradas en el usuario. Con experiencia en React, Node.js, 
          Bootstrap y uso de agentes de inteligencia artificial.
        </p>
        {/* Botones de llamada a la acción */}
        <div className="d-flex justify-content-center gap-3">
          <a href="#proyectos" className="btn btn-light btn-lg px-4">Ver Proyectos</a>
          <a href="#contacto" className="btn btn-outline-light btn-lg px-4">Contáctame</a>
        </div>
      </div>
    </section>
  );
}

export default Summary;
