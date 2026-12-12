/* ========================================
   COMPONENTE EDUCATION (Educación)
   ======================================== */
/* Education.jsx
   Descripción: Sección que muestra la formación académica del desarrollador.
   Renderiza una lista de estudios con año, título, institución y descripción. */

import React from 'react';
import backendCert from '../assets/DesarrolloBackend.pdf';
import backendMongoCert from '../assets/DesarrolloBackendMongoDB.pdf';
import frontendCert from '../assets/DesarrolloFrontend.pdf';
import iaCert from '../assets/DesarrolloIA.pdf';
import codeIaCert from '../assets/CertificadoCodigoIA.pdf';
import redesCert from '../assets/CertificadoRedesSeguridad.pdf';

const educationList = [
  {
    year: '2023 - 2028',
    title: 'Licenciatura en Informática',
    institution: 'Universidad Pedagógica y Tecnológica de Colombia',
    description: 'Formación integral en desarrollo de software, bases de datos y diseño de experiencia de usuarios.',
    certificate: null
  },
  {
    year: '2026',
    title: 'Curso Profesional de desarrollo Backend en MongoDB y NodeJS',
    institution: 'SENA',
    description: 'Desarrollo y consumo de APIRestful con NodeJS y manejo de base de datos NoSQL con MongoDB',
    certificate: backendMongoCert
  },
  {
    year: '2022',
    title: 'Curso Profesional de desarrollo Backend',
    institution: 'Fundación Carlos Slim',
    description: 'Desarrollo de aplicaciones web especializada en procesos de comunicación con servidores haciendo uso de lenguajes como JavaScript, Java y Python',
    certificate: backendCert
  },
  {
    year: '2022',
    title: 'Curso Profesional de Desarrollo Frontend',
    institution: 'Fundación Carlos Slim',
    description: 'Especialización en tecnologías frontend React, NodeJS y frameworks de diseño como bootstrap',
    certificate: frontendCert
  },
  {
    year: '2025',
    title: 'Curso Profesional de Desarrollo en Inteligencia Artificial',
    institution: 'Big School',
    description: 'Formación en fundamentos de inteligencia artificial, machine learning y aplicaciones prácticas con Python.',
    certificate: iaCert
  },
  {
    year: '2026',
    title: 'Curso Profesional de Generación de Código con Inteligencia Artificial',
    institution: 'SENA',
    description: 'Formación especializada en generación y revisión de código generado con Inteligencia Artificial',
    certificate: codeIaCert
  },
  {
    year: '2026',
    title: 'Curso Profesional de Redes y Seguridad',
    institution: 'SENA',
    description: 'Formación en fundamentos de redes, configuración de servicios y buenas prácticas de seguridad informática.',
    certificate: redesCert
  }
];

function Education() {
  return (
    <section id="educacion" className="bg-light">
      <div className="container">
        <h2 className="section-title">Educación</h2>
        <div className="row justify-content-center">
          <div className="col-lg-8">
            {educationList.map((item, index) => (
              <div key={index} className="education-item">
                <div className="d-flex justify-content-between align-items-start flex-wrap">
                  <div>
                    <h4 className="mb-1">{item.title}</h4>
                    <h6 className="text-primary mb-2">{item.institution}</h6>
                    <p className="text-muted mb-0">{item.description}</p>
                  </div>
                  <span className="badge bg-primary fs-6 mt-2 mt-md-0">{item.year}</span>
                </div>
                {item.certificate && (
                  <div className="certificate-wrapper mt-3">
                    <embed
                      src={item.certificate}
                      type="application/pdf"
                      className="certificate-embed"
                      title={`Certificado - ${item.title}`}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
