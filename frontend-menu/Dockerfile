
# Etapa 1: compilar Angular
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

ARG BUILD_CONFIGURATION=gcp

RUN npm run ng -- build \
    --configuration ${BUILD_CONFIGURATION} \
    --base-href /

# Etapa 2: servidor Node.js
FROM node:24-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=8080

# Instalar dependencias de producción
COPY package*.json ./
RUN npm ci --omit=dev

# Copiar Angular compilado
COPY --from=build /app/www ./www

# Copiar proxy autenticado
COPY server ./server

EXPOSE 8080

CMD ["node", "server/server.mjs"]
