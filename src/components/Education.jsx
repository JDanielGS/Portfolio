/* ========================================
   COMPONENTE EDUCATION (Educación)
   ======================================== */
/* Education.jsx
   Descripción: Sección que muestra la formación académica del desarrollador.
   Renderiza una lista de estudios con año, título, institución y descripción. */

import React from 'react';

/* Lista de estudios y cursos realizados */
/* Cada entrada contiene: año, título, institución y descripción */
const educationList = [
  {
    year: '2018 - 2022',
    title: 'Ingeniería en Sistemas',
    institution: 'Universidad Nacional',
    description: 'Formación integral en desarrollo de software, bases de datos y arquitectura de sistemas.'
  },
  {
    year: '2023',
    title: 'Curso Profesional de React',
    institution: 'Plataforma de Cursos Online',
    description: 'Aprendizaje avanzado de React, hooks, context API y desarrollo de aplicaciones modernas.'
  },
  {
    year: '2024',
    title: 'Diplomado en Desarrollo Full Stack',
    institution: 'Instituto Tecnológico',
    description: 'Especialización en tecnologías frontend y backend con Node.js, Express y bases de datos.'
  }
];

function Education() {
  return (
    <section id="educacion" className="bg-light">
      <div className="container">
        {/* Título de la sección */}
        <h2 className="section-title">Educación</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {/* Recorre la lista de estudios y renderiza cada elemento */}
            {educationList.map((item, index) => (
              <div key={index} className="education-item zoom-img">
                <div className="d-flex justify-content-between align-items-start flex-wrap">
                  <div>
                    {/* Título del estudio o curso */}
                    <h4 className="mb-1">{item.title}</h4>
                    {/* Institución educativa */}
                    <h6 className="text-primary mb-2">{item.institution}</h6>
                    {/* Descripción del contenido del estudio */}
                    <p className="text-muted mb-0">{item.description}</p>
                  </div>
                  {/* Año o período como etiqueta (badge) */}
                  <span className="badge bg-primary fs-6 mt-2 mt-md-0">{item.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
