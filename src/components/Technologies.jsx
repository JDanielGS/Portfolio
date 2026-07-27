import React from 'react';

const techUsed = [
  { name: 'React', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/react.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/nodedotjs.svg' },
  { name: 'Bootstrap', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/bootstrap.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/javascript.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/mongodb.svg' },
  { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/css3.svg' }
];

const techToStudy = [
  { name: 'TypeScript', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/typescript.svg' },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/nextdotjs.svg' },
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/python.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/docker.svg' },
  { name: 'AWS', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/amazonwebservices.svg' },
  { name: 'GraphQL', icon: 'https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/graphql.svg' }
];

function Technologies() {
  return (
    <section id="tecnologias" className="bg-light">
      <div className="container">
        <h2 className="section-title">Tecnologías</h2>
        <div className="row">
          <div className="col-lg-6 mb-5 mb-lg-0">
            <h3 className="text-center mb-4 tech-subtitle">Tecnologías Usadas</h3>
            <div className="row g-3">
              {techUsed.map((tech, index) => (
                <div key={index} className="col-4 col-md-2">
                  <div className="tech-card">
                    <img src={tech.icon} alt={tech.name} className="tech-icon" />
                    <p className="tech-name">{tech.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <h3 className="text-center mb-4 tech-subtitle">Tecnologías a Estudiar</h3>
            <div className="row g-3">
              {techToStudy.map((tech, index) => (
                <div key={index} className="col-4 col-md-2">
                  <div className="tech-card tech-card-hover">
                    <img src={tech.icon} alt={tech.name} className="tech-icon" />
                    <p className="tech-name">{tech.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Technologies;
