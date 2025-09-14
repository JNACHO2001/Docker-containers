# Imagen base ligera de Node.js
FROM node:22-alpine

# Establecer directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiar package.json y package-lock.json primero (mejora caché de dependencias)
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto de los archivos del proyecto
COPY . .

# Exponer puerto 3000
EXPOSE 3000

# Comando por defecto para arrancar la app
CMD ["node", "index.js"]
