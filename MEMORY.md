# MEMORY.md — Portafolio (proyecto_8)

## Resumen de la aplicación
- Portafolio web personal de **José Daniel Gacha Suta** (desarrollador Full Stack).
- Sitio de una sola página (SPA) en español, responsivo, construido con React + Vite + Bootstrap.
- Secciones: **Resumen/Inicio** (`#resumen`), **Proyectos** (`#proyectos`), **Tecnologías** (`#tecnologias`), **Educación** (`#educacion`), **Contacto** (`#contacto`) y pie de página.
- Funcionalidades clave:
  - Navbar fija con navegación por anclas.
  - Carrusel de proyectos (Bootstrap) con imagen, descripción y enlaces a GitHub/demo.
  - Cuadrícula de tecnologías usadas y a estudiar (iconos desde simple-icons CDN).
  - Lista de formación con PDFs de certificados embebidos (`<embed>`).
  - Formulario de contacto que abre Gmail (`mail.google.com`) con asunto/cuerpo prellenados; el correo destino se ofusca con cifrado César (+3) en `src/utils/encryption.js` (ofuscación básica, no seguridad real).
  - Iconos de redes (LinkedIn/GitHub) y estilos/animaciones en `src/App.css`.

## Stack y dependencias
- **Runtime build:** Node.js 22 (Alpine en Docker), Vite 6 (6.4.6 en lock), `@vitejs/plugin-react`.
- **UI:** React 19, Bootstrap 5.3.3 (CSS + bundle JS), Bootstrap Icons (CDN en `index.html`).
- **Servidor producción:** Nginx 1.27 (Alpine) sirviendo `dist/` como SPA.
- Gestor: npm (`package-lock.json` v3). `type: module`.

## Estructura relevante
```
proyecto_8/
├─ index.html                 # HTML base, meta SEO/OG, Bootstrap Icons CDN, monta #root
├─ vite.config.js             # Puerto 3000, host true, strictPort, open desactivado en Docker
├─ package.json               # scripts: dev/build/preview
├─ src/
│  ├─ main.jsx                # Entry point; importa bootstrap css/js, App y App.css
│  ├─ App.jsx                 # Compone Navbar, Summary, Projects, Technologies, Education, Contacts, Footer
│  ├─ App.css                 # Estilos globales y responsivos
│  ├─ assets/                 # Imágenes (PNG) y certificados (PDF) importados por componentes
│  ├─ components/             # Navbar, Summary, Projects, Technologies, Education, Contacts, Footer
│  └─ utils/encryption.js     # encryptEmail/decryptEmail (César +3)
├─ public/                    # (vacío o assets públicos estáticos)
├─ Dockerfile                 # Multi-stage: node:22-alpine -> nginx:1.27-alpine
├─ docker-compose.yml         # Producción: puerto ${PORTAFOLIO_PORT:-6060}->80, proyecto "portfolio"
├─ docker-compose.dev.yml     # Desarrollo: puerto 3000, hot reload, proyecto "portfolio-dev"
├─ .env.example               # Plantilla para cambiar PORTAFOLIO_PORT
├─ nginx.conf                 # SPA fallback, gzip, cache de /assets/, headers básicos
├─ .dockerignore              # Excluye node_modules, dist, .git, .env, IDE, etc.
└─ README.md                  # Instrucciones de ejecución y personalización
```

## Estado de dockerización
- **Dockerización completa y verificada (2026-12-11):**
  - `Dockerfile` multi-etapa: `node:22-alpine` ejecuta `npm ci` + `npm run build`; `nginx:1.27-alpine` sirve `dist/`. No requiere Node en el host.
  - `HEALTHCHECK` usa `http://127.0.0.1/` (no `localhost`, porque en Alpine resuelve primero a IPv6 y nginx escucha en IPv4).
  - `docker-compose.yml`: imagen/contenedor `portafolio`, puerto `6060` configurable con `PORTAFOLIO_PORT`, `restart: unless-stopped`. (El 8080 estaba ocupado por otro proyecto en el equipo de desarrollo).
  - `docker-compose.dev.yml`: hot reload montando el código, `node_modules` en volumen anónimo, `CHOKIDAR_USEPOLLING=true` y `WATCHPACK_POLLING=true` para Windows. Proyecto separado `portfolio-dev` para no colisionar con producción.
  - `nginx.conf`: `try_files` para SPA, gzip, caché inmutable para assets con hash y `no-cache` para `index.html`.
  - `.dockerignore` evita copiar dependencias/artefactos/secretos al contexto.
- **Validaciones realizadas:** `docker compose config` OK; `docker compose build` OK; contenedor en estado `healthy`; `GET /` 200; fallback SPA 200; JS/CSS/PNG/PDF 200 con tipos correctos; renderizado real con Chrome headless tanto en producción (6060) como en desarrollo (3000), incluyendo los certificados nuevos.

## Comandos necesarios

### Con Docker (recomendado; no requiere Node en el host)
Requisitos: Docker + Docker Compose.

```bash
# Producción (build + serve con Nginx) — acceso: http://localhost:6060
docker compose up --build -d

# Ver estado/logs
docker compose ps
docker compose logs -f

# Detener producción
docker compose down

# Desarrollo con hot reload — acceso: http://localhost:3000
docker compose -f docker-compose.dev.yml up

# Detener desarrollo
docker compose -f docker-compose.dev.yml down
```

Cambiar el puerto en un equipo donde 6060 esté ocupado:
```bash
copy .env.example .env   # Windows
# cp .env.example .env   # Linux/macOS
# editar PORTAFOLIO_PORT y ejecutar:
docker compose up -d
```

Acceso desde otro dispositivo en la misma red: `http://IP-DEL-EQUIPO:6060` (prod) o `http://IP-DEL-EQUIPO:3000` (dev).

Alternativa sin Compose:
```bash
docker build -t portafolio:latest .
docker run -d -p 6060:80 --name portafolio --restart unless-stopped portafolio:latest
docker stop portafolio && docker rm portafolio
```

### Sin Docker (requiere Node.js 22+ y npm)
```bash
npm install        # instalar dependencias
npm run dev        # servidor desarrollo (http://localhost:3000)
npm run build      # build de producción en dist/
npm run preview    # previsualizar build
```

## Notas / gotchas
- El build genera assets grandes (PDFs/imágenes en `src/assets` se empaquetan en `dist/assets`); esto es esperado por los certificados embebidos (el PDF de IA pesa ~8.7 MB).
- `vite.config.js` abre el navegador solo cuando no existe `DOCKER=true`.
- En producción, cualquier cambio de contenido requiere `docker compose up --build -d` para reconstruir la imagen; en desarrollo se recarga solo.
- Certificados añadidos: `CertificadoCodigoIA.pdf` (SENA, Generación de Código con IA) y `CertificadoRedesSeguridad.pdf` (SENA, Redes y Seguridad), ambos importados en `Education.jsx`. Se corrigió una referencia inexistente (`iaCertSena`) que rompía el renderizado.
- La "encriptación" del correo es solo ofuscación en cliente (César +3); no protege el correo frente a un atacante decidido.
- Algunos textos/placeholders del portafolio (Proyecto 3/4, URLs demo/vercel, meta `og:url`/canonical) son genéricos y pueden requerir actualización de contenido.
- El `node_modules` local puede estar incompleto; es irrelevante para Docker porque `.dockerignore` lo excluye y las dependencias se instalan dentro de la imagen.
- Repositorio git: rama `main`, remoto `origin`/`get` -> `https://github.com/JDanielGS/Portfolio.git`.
