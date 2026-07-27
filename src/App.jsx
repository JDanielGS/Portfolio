/* ========================================
   COMPONENTE PRINCIPAL APP
   ======================================== */
/* App.jsx
   Descripción: Componente raíz de la aplicación.
   Organiza y renderiza todos los componentes del portafolio en orden:
   Navbar, Resumen, Proyectos, Educación, Contacto y Footer. */

import React from 'react';
import Navbar from './components/Navbar';
import Summary from './components/Summary';
import Projects from './components/Projects';
import Technologies from './components/Technologies';
import Education from './components/Education';
import Contacts from './components/Contacts';
import Footer from './components/Footer';

function App() {
  return (
    <div>
      {/* Barra de navegación fija en la parte superior */}
      <Navbar />
      {/* Sección de inicio / resumen personal */}
      <Summary />
      {/* Carrusel de proyectos con enlaces a GitHub y Vercel */}
      <Projects />
      {/* Cuadrícula de tecnologías usadas y por estudiar */}
      <Technologies />
      {/* Lista de formación académica */}
      <Education />
      {/* Formulario de contacto e iconos de redes sociales */}
      <Contacts />
      {/* Pie de página con derechos reservados */}
      <Footer />
    </div>
  );
}

export default App;
