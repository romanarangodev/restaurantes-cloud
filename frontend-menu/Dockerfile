# Etapa 1: Compilación de Angular
FROM node:24-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm ci

COPY . .

ARG BUILD_CONFIGURATION=gcp

RUN npm run ng -- build \
    --configuration ${BUILD_CONFIGURATION} \
    --base-href /
#RUN npm run ng -- build --configuration gcp --base-href /

# Etapa 2: Servidor web Nginx
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

COPY --from=build /app/www /usr/share/nginx/html

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
