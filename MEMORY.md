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
- **Runtime build:** Node.js 20 (Alpine en Docker), Vite 6, `@vitejs/plugin-react`.
- **UI:** React 19, Bootstrap 5.3.3 (CSS + bundle JS), Bootstrap Icons (CDN en `index.html`).
- **Servidor producción:** Nginx 1.27 (Alpine) sirviendo `dist/` como SPA.
- Gestor: npm (`package-lock.json` presente). `type: module`.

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
├─ Dockerfile                 # Multi-stage: build (node:20-alpine) -> production (nginx)
├─ docker-compose.yml         # Producción: puerto 8080->80, restart unless-stopped
├─ docker-compose.dev.yml     # Desarrollo: puerto 3000, hot reload, volumen montado
├─ nginx.conf                 # SPA fallback, gzip, cache de /assets/, headers básicos
├─ .dockerignore              # Excluye node_modules, dist, .git, .env, IDE, etc.
└─ README.md                  # Instrucciones básicas de ejecución
```

## Estado de dockerización
- **Dockerización completa y verificada (estructura/config):**
  - `Dockerfile` multi-etapa: compila con Node dentro del contenedor (`npm ci` + `npm run build`) y sirve con Nginx. No requiere Node en el host.
  - `docker-compose.yml` para producción (imagen `portafolio-proyecto8:latest`, contenedor `portafolio-proyecto8`, healthcheck en Dockerfile).
  - `docker-compose.dev.yml` para desarrollo con hot reload (monta código, conserva `node_modules` en volumen anónimo, `CHOKIDAR_USEPOLLING=true` para compatibilidad Windows/FS).
  - `nginx.conf` con `try_files` para SPA, compresión gzip, caché inmutable para assets hasheados y `no-cache` para `index.html`.
  - `.dockerignore` evita copiar dependencias/artefactos/secretos al contexto.
- **Validaciones realizadas en esta revisión:** `docker compose config` OK para ambos compose; `npm run build` OK (genera `dist/`).
- Nota: no se ejecutó `docker build` completo aquí (depende del daemon/tiempo), pero la configuración es coherente y lista para usar.

## Comandos necesarios

### Con Docker (recomendado; no requiere Node en el host)
Requisitos: Docker + Docker Compose.

```bash
# Producción (build + serve con Nginx) — acceso: http://localhost:8080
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

Acceso desde otro dispositivo en la misma red: `http://IP-DEL-EQUIPO:8080` (prod) o `http://IP-DEL-EQUIPO:3000` (dev).

Alternativa sin Compose:
```bash
docker build -t portafolio-proyecto8 .
docker run -d -p 8080:80 --name portafolio-proyecto8 portafolio-proyecto8
docker stop portafolio-proyecto8 && docker rm portafolio-proyecto8
```

### Sin Docker (requiere Node.js 20+ y npm)
```bash
npm install        # instalar dependencias
npm run dev        # servidor desarrollo (http://localhost:3000)
npm run build      # build de producción en dist/
npm run preview    # previsualizar build
```

## Notas / gotchas
- El build genera assets grandes (PDFs/imágenes en `src/assets` se empaquetan en `dist/assets`); esto es esperado por los certificados embebidos.
- `vite.config.js` abre el navegador solo cuando no existe `DOCKER=true`.
- La "encriptación" del correo es solo ofuscación en cliente (César +3); no protege el correo frente a un atacante decidido.
- Algunos textos/placeholders del portafolio (Proyecto 3/4, URLs demo/vercel, meta `og:url`/canonical) son genéricos y pueden requerir actualización de contenido.
- Hay artefactos locales (`dist/`, `node_modules/`) en el workspace; están ignorados por git/docker según corresponde.
- Repositorio git: rama `main`, remoto `origin`/`get` -> `https://github.com/JDanielGS/Portfolio.git`.
