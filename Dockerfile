# syntax=docker/dockerfile:1

# ========================================
# ETAPA 1: COMPILACIÓN (build)
# ========================================
# Usa Node solo dentro del contenedor: el dispositivo anfitrión
# no necesita tener Node.js ni npm instalados.
FROM node:20-alpine AS build
WORKDIR /app

# Copia primero los manifiestos para aprovechar la caché de capas
COPY package*.json ./
RUN npm ci

# Copia el resto del código y genera la versión estática optimizada
COPY . .
RUN npm run build

# ========================================
# ETAPA 2: SERVIDOR WEB (production)
# ========================================
# Nginx sirve los archivos estáticos generados por Vite.
FROM nginx:1.27-alpine AS production

# Configuración propia: fallback SPA, compresión y caché
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

# Verifica que el servidor responda correctamente
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost/ >/dev/null 2>&1 || exit 1

CMD ["nginx", "-g", "daemon off;"]
