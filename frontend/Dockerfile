# Etapa 1 — Build
FROM node:20-alpine AS build
WORKDIR /app

# Copiar dependencias primero (optimización de caché)
COPY package*.json .
RUN npm install

# Copiar el resto y compilar
COPY . .
RUN npm run build

# Etapa 2 — Servidor web ligero
FROM nginx:alpine AS runtime
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]