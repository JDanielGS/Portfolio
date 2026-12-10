# Portafolio Profesional

Portafolio web desarrollado con React, Vite y Bootstrap.

## Ejecución con Docker

Gracias a Docker, el proyecto se puede ejecutar en cualquier dispositivo
(Windows, macOS, Linux, servidores, Raspberry Pi, etc.) **sin instalar Node.js
ni ninguna dependencia**: todo se ejecuta dentro de contenedores.

### Requisitos

- [Docker](https://docs.docker.com/get-docker/) (con Docker Compose incluido).

### Producción (recomendado)

Compila la aplicación y la sirve con Nginx:

```bash
docker compose up --build -d
```

Abrir en el navegador:

- En el mismo equipo: <http://localhost:8080>
- Desde otro dispositivo de la red: `http://IP-DEL-EQUIPO:8080`
  (ej. `http://192.168.1.50:8080`)

Para detener el contenedor:

```bash
docker compose down
```

### Desarrollo (hot reload)

```bash
docker compose -f docker-compose.dev.yml up
```

Disponible en <http://localhost:3000>.

### Ejecución sin Docker Compose

```bash
docker build -t portafolio-proyecto8 .
docker run -d -p 8080:80 --name portafolio-proyecto8 portafolio-proyecto8
```

## Ejecución local sin Docker

Requiere Node.js 20 o superior:

```bash
npm install
npm run dev
```
