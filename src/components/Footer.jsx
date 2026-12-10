/* ========================================
   COMPONENTE FOOTER (Pie de Página)
   ======================================== */
/* Footer.jsx
   Descripción: Pie de página simple con copyright y año dinámico. */

import React from 'react';

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-4">
      <div className="container">
        {/* Muestra el año actual automáticamente con la función getFullYear() */}
        <p className="mb-0">
          &copy; {new Date().getFullYear()} José Daniel Gacha Suta - Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
