/* ========================================
   COMPONENTE PROJECTS (Proyectos)
   ======================================== */
/* Projects.jsx
   Descripción: Carrusel de proyectos con imágenes, descripciones y enlaces.
   Cada proyecto incluye enlace al repositorio en GitHub y demo en Vercel.
   Las imágenes tienen efecto de zoom al pasar el cursor. */

import React from 'react';

/* Lista de proyectos del portafolio */
/* Cada objeto contiene: id, título, descripción, imagen, enlace a GitHub y enlace a demo */
const projects = [
  {
    id: 1,
    title: 'Proyecto 1',
    description: 'Descripción breve del primer proyecto. Aplicación web desarrollada con React y Node.js.',
    image: 'https://via.placeholder.com/800x400/007bff/ffffff?text=Proyecto+1',
    github: 'https://github.com/tu-usuario/proyecto-1',
    demo: 'https://proyecto-1.vercel.app'
  },
  {
    id: 2,
    title: 'Proyecto 2',
    description: 'Descripción breve del segundo proyecto. Plataforma responsiva con Bootstrap.',
    image: 'https://via.placeholder.com/800x400/28a745/ffffff?text=Proyecto+2',
    github: 'https://github.com/tu-usuario/proyecto-2',
    demo: 'https://proyecto-2.vercel.app'
  },
  {
    id: 3,
    title: 'Proyecto 3',
    description: 'Descripción breve del tercer proyecto. Aplicación full stack con base de datos.',
    image: 'https://via.placeholder.com/800x400/ffc107/000000?text=Proyecto+3',
    github: 'https://github.com/tu-usuario/proyecto-3',
    demo: 'https://proyecto-3.vercel.app'
  },
  {
    id: 4,
    title: 'Proyecto 4',
    description: 'Descripción breve del cuarto proyecto. Dashboard interactivo con gráficos.',
    image: 'https://via.placeholder.com/800x400/dc3545/ffffff?text=Proyecto+4',
    github: 'https://github.com/tu-usuario/proyecto-4',
    demo: 'https://proyecto-4.vercel.app'
  }
];

function Projects() {
  return (
    <section id="proyectos">
      <div className="container">
        {/* Título de la sección */}
        <h2 className="section-title">Proyectos</h2>

        {/* Carrusel de Bootstrap con indicadores y controles de navegación */}
        <div id="projectsCarousel" className="carousel slide" data-bs-ride="carousel">
          {/* Indicadores (puntos) del carrusel, uno por proyecto */}
          <div className="carousel-indicators">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                data-bs-target="#projectsCarousel"
                data-bs-slide-to={index}
                className={index === 0 ? 'active' : ''}
                aria-current={index === 0 ? 'true' : undefined}
                aria-label={`Proyecto ${index + 1}`}
              ></button>
            ))}
          </div>

          {/* Contenedor de las diapositivas del carrusel */}
          <div className="carousel-inner rounded shadow">
            {projects.map((project, index) => (
              <div key={project.id} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                {/* Imagen del proyecto con efecto de zoom */}
                <div className="zoom-img" style={{ height: '400px' }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    className="d-block w-100"
                  />
                </div>
                {/* Texto superpuesto con descripción y enlaces (visible solo en md+) */}
                <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-75 rounded p-3">
                  <h5>{project.title}</h5>
                  <p>{project.description}</p>
                  <div className="d-flex justify-content-center gap-2">
                    {/* Enlace al repositorio en GitHub */}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-dark btn-sm"
                    >
                      <i className="bi bi-github"></i> GitHub
                    </a>
                    {/* Enlace a la demo en Vercel */}
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <i className="bi bi-box-arrow-up-right"></i> Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Botón de navegación hacia atrás */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#projectsCarousel"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Anterior</span>
          </button>
          {/* Botón de navegación hacia adelante */}
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#projectsCarousel"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon" aria-hidden="true"></span>
            <span className="visually-hidden">Siguiente</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Projects;
