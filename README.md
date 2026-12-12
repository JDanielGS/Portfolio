# Portafolio Profesional

Portafolio web desarrollado con React, Vite y Bootstrap.

La aplicación está **completamente dockerizada**: incluye Node.js y Nginx dentro
de la imagen, por lo que no es necesario instalar Node, npm ni ninguna
dependencia en el equipo donde se ejecute. Funciona igual en Windows, macOS,
Linux, servidores o Raspberry Pi (arquitecturas amd64/arm64).

## Requisitos

- [Docker](https://docs.docker.com/get-docker/) con Docker Compose incluido.
  En Windows/macOS basta con Docker Desktop.

## Activación (producción)

Desde la raíz del proyecto:

```bash
docker compose up --build -d
```

Abrir en el navegador:

- En el mismo equipo: <http://localhost:6060>
- Desde otro dispositivo de la red: `http://IP-DEL-EQUIPO:6060`
  (ej. `http://192.168.1.50:6060`)

Comandos útiles:

```bash
docker compose ps                  # estado y salud del contenedor
docker compose logs -f             # ver registros en vivo
docker compose up --build -d       # recompilar tras cambiar el código
docker compose down                # detener y eliminar el contenedor
```

### Cambiar el puerto

El puerto publicado por defecto es **6060**. Si está ocupado en otro equipo:

```bash
copy .env.example .env        # Windows (CMD/PowerShell)
# cp .env.example .env        # macOS / Linux
```

Edita `PORTAFOLIO_PORT` en `.env` y vuelve a ejecutar:

```bash
docker compose up -d
```

## Desarrollo (hot reload)

Monta el código fuente dentro del contenedor y recarga los cambios al guardar:

```bash
docker compose -f docker-compose.dev.yml up
```

Disponible en <http://localhost:3000>. Detener con `Ctrl+C` o:

```bash
docker compose -f docker-compose.dev.yml down
```

## Arquitectura del contenedor

- **Etapa `build`** (`node:22-alpine`): instala dependencias con `npm ci` y
  compila con `npm run build`, generando `dist/`.
- **Etapa `production`** (`nginx:1.27-alpine`): sirve `dist/` como SPA.
  - `nginx.conf`: fallback a `index.html`, gzip, caché para `/assets/` y
    cabeceras de seguridad básicas.
  - `HEALTHCHECK` contra `http://127.0.0.1/`.
- **`.dockerignore`**: excluye `node_modules`, `dist`, `.git`, entornos y
  archivos del IDE para que la imagen sea limpia y reproducible.
- **`docker-compose.yml`**: producción, puerto `${PORTAFOLIO_PORT:-6060}` y
  reinicio automático (`unless-stopped`).
- **`docker-compose.dev.yml`**: desarrollo con el código montado como volumen
  y `node_modules` aislado dentro del contenedor.

## Ejecución sin Docker Compose

```bash
docker build -t portafolio:latest .
docker run -d -p 6060:80 --name portafolio --restart unless-stopped portafolio:latest
```

Detener y eliminar:

```bash
docker stop portafolio
docker rm portafolio
```

## Ejecución local sin Docker (opcional)

Requiere Node.js 22 o superior:

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # genera dist/
npm run preview    # previsualiza el build
```

## Personalización del contenido

El contenido editable vive en `src/` (componentes, estilos e imágenes/PDFs en
`src/assets/`). En producción, después de cualquier cambio ejecuta
`docker compose up --build -d` para reconstruir la imagen; en desarrollo el
navegador se actualiza automáticamente.
