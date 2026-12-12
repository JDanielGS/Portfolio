/* ========================================
   COMPONENTE PROJECTS (Proyectos)
   ======================================== */
/* Projects.jsx
   Descripción: Carrusel de proyectos con imágenes, descripciones y enlaces.
   Cada proyecto incluye enlace al repositorio en GitHub y demo en Vercel.
   Las imágenes tienen efecto de zoom al pasar el cursor. */

import React from 'react';
import CapturaTienda from '../assets/CapturaTienda.PNG'
import CapturaIA from '../assets/CapturaIdea.PNG'
import ImagenBiblioteca from '../assets/CapturaBiblioteca.png'

/* Lista de proyectos del portafolio */
/* Cada objeto contiene: id, título, descripción, imagen, enlace a GitHub y enlace a demo */
const projects = [
  {
    id: 1,
    title: 'Proyecto 1',
    description: 'Sistema de tienda virtual con elementos de almacenamiento en MongoDB usando React junto a NodeJS para poder realizar el proyecto en el apartado Frontend y Backend',
    image: CapturaTienda,
    github: 'https://github.com/JDanielGS/mi_tienda',
    demo: '#'
  },
  {
    id: 2,
    title: 'Proyecto 2',
    description: 'Plataforma encargada de generar ideas mediante el uso de inteligencia artificial en local haciendo uso de Ollama, React, NodeJS y SQLite para la administración de la página.',
    image: CapturaIA,
    github: 'https://github.com/JDanielGS/Idea_Studio_AI',
    demo: '#'
  },
  {
    id: 3,
    title: 'Proyecto 3',
    description: 'Aplicación desarrollada en JavaSpringBoot junto con asistencia de agentes de IA OpenCode que permite la administración de inventario, solicitudes de libros y cobro de deudas generadas por préstamos atrasados',
    image: ImagenBiblioteca,
    github: 'https://github.com/JDanielGS/Biblioteca-San-Fernando.git',
    demo: '#'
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
