/* ========================================
   COMPONENTE CONTACTS (Contacto)
   ======================================== */
/* Contacts.jsx
   Descripción: Sección de contacto con formulario y enlaces a redes sociales.
   El formulario utiliza encriptación para proteger la dirección de correo
   antes de abrir Gmail. Incluye iconos de LinkedIn y GitHub con zoom. */

import React, { useState } from 'react';
import { encryptEmail } from '../utils/encryption';

function Contacts() {
  /* Estado del formulario: nombre, email y mensaje del usuario */
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  /* Estado para mostrar mensaje de confirmación después de enviar */
  const [mensajeEnviado, setMensajeEnviado] = useState(false);

  /* Actualiza el estado cuando el usuario escribe en los campos */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  /* Maneja el envío del formulario */
  const handleSubmit = (e) => {
    e.preventDefault();
    /* Encripta la dirección de correo usando cifrado César (desplazamiento +3) */
    const encryptedEmail = encryptEmail('tu-correo@gmail.com');
    /* Prepara el asunto y cuerpo del mensaje codificado para URL */
    const subject = encodeURIComponent(`Mensaje de ${formData.nombre} desde tu portafolio`);
    const body = encodeURIComponent(
      `Nombre: ${formData.nombre}\nEmail: ${formData.email}\n\nMensaje:\n${formData.mensaje}`
    );
    /* Construye enlace de Gmail con los parámetros (el email viaja encriptado en la URL) */
    const mailtoLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encryptedEmail}&su=${subject}&body=${body}`;
    window.open(mailtoLink, '_blank');
    /* Muestra mensaje de éxito y resetea el formulario */
    setMensajeEnviado(true);
    setFormData({ nombre: '', email: '', mensaje: '' });
    /* Oculta el mensaje de éxito después de 5 segundos */
    setTimeout(() => setMensajeEnviado(false), 5000);
  };

  return (
    <section id="contacto">
      <div className="container">
        {/* Título de la sección */}
        <h2 className="section-title">Contacto</h2>
        <div className="row justify-content-center">
          {/* Columna izquierda: Formulario de contacto */}
          <div className="col-lg-6 mb-5">
            <form onSubmit={handleSubmit}>
              {/* Campo: Nombre */}
              <div className="mb-3">
                <label htmlFor="nombre" className="form-label">Nombre</label>
                <input
                  type="text"
                  className="form-control"
                  id="nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              </div>
              {/* Campo: Correo Electrónico */}
              <div className="mb-3">
                <label htmlFor="email" className="form-label">Correo Electrónico</label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
              {/* Campo: Mensaje (área de texto) */}
              <div className="mb-3">
                <label htmlFor="mensaje" className="form-label">Mensaje</label>
                <textarea
                  className="form-control"
                  id="mensaje"
                  name="mensaje"
                  rows="5"
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>
              {/* Botón de envío */}
              <button type="submit" className="btn btn-primary w-100">
                Enviar Mensaje
              </button>
              {/* Mensaje de confirmación temporal */}
              {mensajeEnviado && (
                <div className="alert alert-success mt-3" role="alert">
                  Mensaje preparado. Se abrirá tu correo para enviarlo.
                </div>
              )}
            </form>
          </div>

          {/* Columna derecha: Iconos de redes sociales */}
          <div className="col-lg-4 offset-lg-1">
            <div className="text-center">
              <h4 className="mb-4">Encuéntrame en:</h4>
              <div className="d-flex justify-content-center gap-4">
                {/* Enlace a LinkedIn con icono SVG y efecto de zoom */}
                <a
                  href="https://www.linkedin.com/in/tu-usuario"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zoom-img"
                >
                  <img
                    src="https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/linkedin.svg"
                    alt="LinkedIn"
                    className="social-icon"
                    style={{ filter: 'invert(27%) sepia(96%) saturate(2476%) hue-rotate(200deg)' }}
                  />
                </a>
                {/* Enlace a GitHub con icono SVG y efecto de zoom */}
                <a
                  href="https://github.com/tu-usuario"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="zoom-img"
                >
                  <img
                    src="https://cdn.jsdelivr.net/npm/simple-icons@v13/icons/github.svg"
                    alt="GitHub"
                    className="social-icon"
                    style={{ filter: 'invert(0%)' }}
                  />
                </a>
              </div>
              <p className="mt-4 text-muted">
                ¡Conéctate conmigo en LinkedIn o revisa mi código en GitHub!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contacts;
